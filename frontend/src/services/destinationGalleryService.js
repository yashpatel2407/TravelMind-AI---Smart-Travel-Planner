import { getDestinationSingleImage, getPrimaryImage } from "./destinationImageService";

export { getDestinationSingleImage, getPrimaryImage };

export const getDestinationGallery = (cityName) => {
    const url = getDestinationSingleImage(cityName);
    return [{ url, title: cityName, caption: cityName }];
};

export const DESTINATION_GALLERIES = {};
