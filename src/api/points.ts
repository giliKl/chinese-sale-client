import { http } from './http';

export const PointsApi = {
  getByStudentId: (studentId: string) =>
    http.get(`/points/${encodeURIComponent(studentId)}`).then(r => r.data as { points: number }),
};

