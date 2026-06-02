import api from "./api";
import {
  API_ROUTES
} from "../constants/apiRoutes";

export async function checkHealth() {
  return api.get(
    API_ROUTES.HEALTH
  );
}
