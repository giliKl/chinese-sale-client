import { http } from './http';

export const WinnersApi = {
  getTodayWinners: () => http.get(`/winners/todayWinners`).then(r => r.data as Array<{ name: string; grade: string }> | string),
  getDailyLotteryData: () => http.get(`/winners/dailyLotteryData`).then(r => r.data as { isShow: boolean; minimumDonation?: number }),
};

