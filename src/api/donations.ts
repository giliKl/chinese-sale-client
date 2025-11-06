import { http } from './http';

export const DonationsApi = {
  getByDonationId: (donationId: string) =>
    http.get(`/donations/donationId/${encodeURIComponent(donationId)}`).then(r => r.data as { recordId: string; totalDonations: number }),

  getStudentSum: (studentId: string) =>
    http.get(`/donations/${encodeURIComponent(studentId)}`).then(r => r.data as { sum: number }),

  getStudentDonations: (studentId: string) =>
    http.get(`/donations/studentDonations/${encodeURIComponent(studentId)}`).then(r => r.data as any[]),

  getClassNameByStudentId: (studentId: string) =>
    http.get(`/donations/class-name/${encodeURIComponent(studentId)}`).then(r => r.data as { grade: string }),

  getClassSum: (studentId: string) =>
    http.get(`/donations/class-sum/${encodeURIComponent(studentId)}`).then(r => r.data as { sum: number }),

  getClassSumTarget: (studentId: string) =>
    http.get(`/donations/class-sum-target/${encodeURIComponent(studentId)}`).then(r => r.data as { classSum: number; target?: { name: string; targetSum: number; remainingAmount: number } }),

  getClassDonationsList: (grade: string) =>
    http
      .get(`/donations/list/${encodeURIComponent(grade)}`)
      .then(
        (r) =>
          r.data as Array<{
            id: string;
            studentName: string;
            amount: number;
            paymentMethod: string;
            package: string;
          }>
      ),

  getDetailsBySubmissionId: (submissionId: string) =>
    http.get(`/donations/details/${encodeURIComponent(submissionId)}`).then(r => r.data as { sum: number; date: string; paymentMethodEN: string; package: string; donationId: string; isDailyWinner: boolean }),

  updateStatuses: (donationIds: string[]) =>
    http.put(`/donations/update-status`, { donationIds }).then(r => r.data as { message: string; donationIds: string[] }),

  getDonationProducts: (donationId: string) =>
    http.get(`/donations/donation-products/${encodeURIComponent(donationId)}`).then(r => r.data as { products: Array<{ key: string; cardsAmount: number }>; package: string | null; recordId: string | null; donationSum: number; id: string | null }),

  create: (payload: any) => http.post(`/donations/create`, payload).then(r => r.data as { message: string; recordId: string; donationId: string | number; status: string; sum: number }),
};
