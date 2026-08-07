import pandas as pd
import numpy as np
import os
import json

def run_data_analysis():
    print("Initializing Pandas travel analysis...")
    
    # 1. Simulate reading raw trip data (data cleaning and exploration)
    raw_data = {
        "TripId": [101, 102, 103, 104, 105, 101, 102, 103, 104, 105, 106, 107],
        "DestinationName": ["Goa", "Manali", "Udaipur", "Jaipur", "Munnar", "Goa", "Manali", "Udaipur", "Jaipur", "Munnar", "Leh Ladakh", "Kashmir"],
        "Category": ["Food", "Hotel", "Transport", "Shopping", "Entertainment", "Food", "Hotel", "Transport", "Shopping", "Entertainment", "Hotel", "Medical"],
        "AmountSpent": [1200, 8500, 3200, 4500, 2200, 1500, 9200, 3100, 4900, 2500, 18000, 1500],
        "TravelDays": [4, 6, 3, 4, 5, 4, 6, 3, 4, 5, 7, 6],
        "Notes": ["Dinner at Curlies", "Resort stay", "Taxi fare", "Local craft", "Tour package", "Lunch shack", "Cabin charge", "Cab ride", "Clothing purchase", "Boating cost", "Luxury tent", "Emergency clinic stay"]
    }
    
    df = pd.DataFrame(raw_data)
    
    # 2. Data Cleaning: Check for nulls and clean
    df["Notes"] = df["Notes"].fillna("No description")
    df["AmountSpent"] = df["AmountSpent"].astype(float)
    
    # 3. Explore & Describe
    print("\n--- Dataset Description ---")
    description = df.describe().to_string()
    print(description)
    
    # 4. GroupBy Analysis: Spendings per Category and per Destination
    print("\n--- Spending Category Groupings ---")
    category_group = df.groupby("Category")["AmountSpent"].agg(["sum", "mean", "count"])
    print(category_group)
    
    print("\n--- Spendings per Destination ---")
    dest_group = df.groupby("DestinationName")["AmountSpent"].sum().reset_index()
    print(dest_group)

    # 5. Outlier Detection: Identify expenditures above 2 standard deviations
    mean_spend = df["AmountSpent"].mean()
    std_spend = df["AmountSpent"].std()
    outliers = df[df["AmountSpent"] > (mean_spend + 1.5 * std_spend)]
    print("\n--- Outlier High Expenditures ---")
    print(outliers)

    # Create destination demographics dataset to perform Merge & Correlation
    demographics = {
        "DestinationName": ["Goa", "Manali", "Udaipur", "Jaipur", "Munnar", "Leh Ladakh", "Kashmir"],
        "PopularityScore": [95, 88, 92, 85, 90, 89, 94],
        "HotelCostRating": [4, 3, 4, 3, 3, 5, 4]
    }
    df_demo = pd.DataFrame(demographics)
    
    # Merge datasets
    merged_df = pd.merge(df, df_demo, on="DestinationName", how="inner")
    
    # Correlation matrix
    print("\n--- Correlation Metrics ---")
    correlation = merged_df[["AmountSpent", "TravelDays", "PopularityScore", "HotelCostRating"]].corr()
    print(correlation)

    # Save reports
    os.makedirs("python/reports", exist_ok=True)
    merged_df.to_csv("python/reports/cleaned_travel_dataset.csv", index=False)
    
    summary_stats = {
        "total_expenditure": float(df["AmountSpent"].sum()),
        "average_spent": float(df["AmountSpent"].mean()),
        "max_expenditure": float(df["AmountSpent"].max()),
        "categories_count": int(df["Category"].nunique()),
        "top_spending_destination": str(dest_group.loc[dest_group["AmountSpent"].idxmax()]["DestinationName"])
    }
    
    with open("python/reports/travel_stats_summary.json", "w") as f:
        json.dump(summary_stats, f, indent=4)
        
    print("\nReports successfully saved to python/reports/")

if __name__ == "__main__":
    run_data_analysis()
