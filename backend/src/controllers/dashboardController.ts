import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { prisma } from "../lib/prisma";

interface DailySalesEntry {
  day: number;
  date: string;
  first_month: number | null;
  second_month: number | null;
}

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const now = new Date();

    const currentYear = now.getFullYear();

    const currentMonth = now.getMonth() + 1;

    const previousMonth = currentMonth === 1 ? 12 : currentMonth - 1;

    const previousMonthYear =
      currentMonth === 1 ? currentYear - 1 : currentYear;

    const users = (await prisma.user.count()) || 0;

    const products = (await prisma.product.count()) || 0;

    const orders = (await prisma.order.count()) || 0;

    const totalRevenueResult = await prisma.order.aggregate({
      _sum: { totalAmount: true },
    });

    const totalRevenue = totalRevenueResult._sum.totalAmount || 0;

    const recentOrders =
      (await prisma.order.findMany({
        take: 5,
        orderBy: { orderDate: "desc" },
        select: {
          id: true,
          orderId: true,
          totalAmount: true,
          orderDate: true,
          paymentStatus: true,
          orderStatus: true,
          deliveryStatus: true,
        },
      })) || [];

    const dailySales: DailySalesEntry[] = await prisma.$queryRaw`
      WITH date_series AS (

      SELECT generate_series(1, 31) AS day

      ),

      first_month AS (

      SELECT

      DATE_TRUNC('day', o."orderDate") AS date,

      SUM(o."totalAmount") AS amount

      FROM "Order" o

      WHERE EXTRACT(YEAR FROM o."orderDate") = ${currentYear}

      AND EXTRACT(MONTH FROM o."orderDate") = ${currentMonth}

      GROUP BY DATE_TRUNC('day', o."orderDate")

      ),

      second_month AS (

      SELECT

      DATE_TRUNC('day', o."orderDate") AS date,

      SUM(o."totalAmount") AS amount

      FROM "Order" o

      WHERE EXTRACT(YEAR FROM o."orderDate") = ${previousMonthYear}

      AND EXTRACT(MONTH FROM o."orderDate") = ${previousMonth}

      GROUP BY DATE_TRUNC('day', o."orderDate")

      )

      SELECT

      ds.day,

      TO_CHAR(TO_DATE(${currentYear} || '-' || ${currentMonth} || '-' || ds.day, 'YYYY-MM-DD'), 'YYYY-MM-DD') AS date,

      COALESCE(fm.amount, 0) AS first_month,

      COALESCE(sm.amount, 0) AS second_month

      FROM date_series ds

      LEFT JOIN first_month fm ON EXTRACT(DAY FROM fm.date) = ds.day

      LEFT JOIN second_month sm ON EXTRACT(DAY FROM sm.date) = ds.day

      ORDER BY ds.day

      `;

    const formattedDailySales = dailySales.map((entry) => ({
      date: entry.date,

      currentMonth: Number(entry.first_month) || 0,

      previousMonth: Number(entry.second_month) || 0,
    }));

    const result = {
      card: {
        users,
        products,
        orders,
        totalRevenue,
      },
      recentOrders,

      chartData: formattedDailySales || [],

      // summary: {

      // today: await getTodaySales(),

      // thisMonth: await getMonthSales(currentMonth - 1, currentYear),

      // lastMonth: await getMonthSales(previousMonth - 1, previousMonthYear),

      // },
    };

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

// async function getTodaySales() {
// const startOfDay = new Date();
// startOfDay.setHours(0, 0, 0, 0);
// const endOfDay = new Date();
// endOfDay.setHours(23, 59, 59, 999);
// const result = await prisma.order.aggregate({
// _count: { id: true },
// _sum: { totalAmount: true },
// where: {
// orderDate: { gte: startOfDay, lte: endOfDay },
// },
// });
// return {
// count: result._count.id,
// amount: result._sum.totalAmount || 0,
// };

// }

// async function getMonthSales(monthOffset: number, year: number) {

// const date = new Date(year, monthOffset, 1);

// const start = new Date(date.getFullYear(), date.getMonth(), 1);

// const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);

// const result = await prisma.order.aggregate({

// _count: { id: true },

// _sum: { totalAmount: true },

// where: {

// orderDate: { gte: start, lte: end },

// },

// });

// return {

// count: result._count.id,

// amount: result._sum.totalAmount || 0,

// };

// }
