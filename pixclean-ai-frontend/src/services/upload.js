import api from "./api";

import {
  API_ROUTES
} from "../constants/apiRoutes";

export const removeBackground =
  async (
    file,
    onUploadProgress
  ) => {
    const formData = new FormData();

    formData.append(
      "file",
      file
    );

    const response =
      await api.post(
        API_ROUTES.REMOVE_BG,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          },

          responseType: "blob",

          onUploadProgress
        }
      );

    return response.data;
  };
