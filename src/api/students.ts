import { http } from './http';

export const StudentsApi = {
  getByPassword: (password: string) =>
    http.get(`/student/${encodeURIComponent(password)}`).then(r => r.data as { studentId: string; name: string }),

  getKasharitLogin: (password: string, classCode: string) =>
    http.get(`/student/kasharit/${encodeURIComponent(password)}/${encodeURIComponent(classCode)}`).then(r => r.data as { studentId: string; name: string; className: string; classId: string }),

  getStudentsDonationsByGrade: (grade: string) =>
    http.get(`/student/studentsDonationsByGrade/${encodeURIComponent(grade)}`).then(r => r.data as Array<{ studentName: string; todayDonationsSum: number; allDonationsSum: number }>),

  getIsOrderPrint: (studentId: string) =>
    http.get(`/student/isOrderPrint/${encodeURIComponent(studentId)}`).then(r => r.data as boolean),

  getDateFeature: (name: string) =>
    http.get(`/student/dateFeature/${encodeURIComponent(name)}`).then(r => r.data as string),

  getStudentOrders: (studentId: string) =>
    http.get(`/student/studentOrders/${encodeURIComponent(studentId)}`).then(r => r.data as Array<{ giftName: string; giftCode: string } >),

  updateIsPrint: (studentId: string) =>
    http.put(`/student/updateIsPrint`, { studentId }).then(r => r.data as string),
};

