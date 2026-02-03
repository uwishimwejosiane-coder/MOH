import { getProfile } from "../../../integrations/moodle/moodleClient.js";
import { toDomainAdminDashboard } from "../../../integrations/moodle/mappers/toDomain.js";

export async function fetchAdminDashboard() {
  const profile = await getProfile();
  return toDomainAdminDashboard({ profile });
}
