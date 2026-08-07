import os
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score, confusion_matrix

def generate_mock_travel_data():
    """
    Generates a mock dataset of travels for ML demonstrations.
    Columns: Distance (km), Duration (days), Mode (Flight/Train/Bus), ActualCost ($), Category (Budget/Premium)
    """
    print("Generating mock travel dataset...")
    np.random.seed(42)
    n_samples = 200
    
    # Generate numerical features
    distance = np.random.uniform(50, 2000, n_samples)  # Distance in km
    duration = np.round(distance / np.random.uniform(200, 400, n_samples) + np.random.uniform(1, 7, n_samples))
    
    # Modes of transport
    modes = np.random.choice(["Bus", "Train", "Flight"], n_samples, p=[0.3, 0.4, 0.3])
    
    # Base costs and coefficients
    mode_multipliers = {"Bus": 0.05, "Train": 0.08, "Flight": 0.25}
    base_cost = 20
    
    cost = []
    for dist, dur, mode in zip(distance, duration, modes):
        c = base_cost + dist * mode_multipliers[mode] + dur * 15 + np.random.normal(0, 10)
        cost.append(max(15, c))
    
    cost = np.array(cost)
    
    # Category based on cost per day threshold
    category = []
    for c, dur in zip(cost, duration):
        cost_per_day = c / dur
        category.append("Premium" if cost_per_day > 65 else "Budget")
        
    df = pd.DataFrame({
        "Distance_KM": distance,
        "Duration_Days": duration,
        "Transport_Mode": modes,
        "Cost_USD": cost,
        "Class_Label": category
    })
    
    os.makedirs("data", exist_ok=True)
    df.to_csv(os.path.join("data", "travel_data.csv"), index=False)
    print("Dataset saved to data/travel_data.csv")
    return df

def run_ml_pipeline():
    # Load and explore data using Pandas
    df = generate_mock_travel_data()
    print("\n--- Pandas EDA ---")
    print("Shape of dataset:", df.shape)
    print("First 5 records:")
    print(df.head())
    print("\nSummary Statistics:")
    print(df.describe())
    
    # Feature Engineering & Pre-processing (One-hot encoding for Categorical Features)
    df_encoded = pd.get_dummies(df, columns=["Transport_Mode"], drop_first=True)
    
    # Define features and targets
    X_reg = df_encoded.drop(columns=["Cost_USD", "Class_Label"])
    y_reg = df_encoded["Cost_USD"]
    
    # ==========================================
    # REGRESSION MODEL 
    # Predict Travel Cost
    # ==========================================
    print("\n=== Regression: Predicting Travel Cost ===")
    
    # Train-Validation Split
    X_train_reg, X_test_reg, y_train_reg, y_test_reg = train_test_split(
        X_reg, y_reg, test_size=0.2, random_state=42
    )
    
    # Multiple Linear Regression model
    reg_model = LinearRegression()
    reg_model.fit(X_train_reg, y_train_reg)
    y_pred_reg = reg_model.predict(X_test_reg)
    
    # Regression Evaluation (R², MAE, MSE)
    r2 = r2_score(y_test_reg, y_pred_reg)
    mae = mean_absolute_error(y_test_reg, y_pred_reg)
    mse = mean_squared_error(y_test_reg, y_pred_reg)
    
    print(f"Model Coeffs: {reg_model.coef_}")
    print(f"Model Intercept: {reg_model.intercept_}")
    print(f"R-squared Score: {r2:.4f}")
    print(f"Mean Absolute Error (MAE): ${mae:.2f}")
    print(f"Mean Squared Error (MSE): ${mse:.2f}")
    
    # ==========================================
    # CLASSIFICATION MODEL 
    # Classify as Budget vs Premium Travel
    # ==========================================
    print("\n=== Classification: Budget vs Premium ===")
    
    # Encode Target Class: Budget = 0, Premium = 1
    X_clf = df_encoded.drop(columns=["Cost_USD", "Class_Label"])
    y_clf = df_encoded["Class_Label"].map({"Budget": 0, "Premium": 1})
    
    # Train-Validation Split
    X_train_clf, X_test_clf, y_train_clf, y_test_clf = train_test_split(
        X_clf, y_clf, test_size=0.2, random_state=42
    )
    
    # kNN (k Nearest Neighbours) classifier
    knn_model = KNeighborsClassifier(n_neighbors=5)
    knn_model.fit(X_train_clf, y_train_clf)
    y_pred_clf = knn_model.predict(X_test_clf)
    
    # Evaluation using Confusion Matrix
    cm = confusion_matrix(y_test_clf, y_pred_clf)
    tn, fp, fn, tp = cm.ravel()
    
    accuracy = (tp + tn) / (tp + tn + fp + fn)
    error_rate = 1 - accuracy
    sensitivity = tp / (tp + fn)  # Recall
    specificity = tn / (tn + fp)
    
    print("Confusion Matrix:")
    print(cm)
    print(f"Accuracy: {accuracy * 100:.2f}%")
    print(f"Error Rate: {error_rate * 100:.2f}%")
    print(f"Sensitivity (Recall): {sensitivity * 100:.2f}%")
    print(f"Specificity: {specificity * 100:.2f}%")

if __name__ == "__main__":
    run_ml_pipeline()
