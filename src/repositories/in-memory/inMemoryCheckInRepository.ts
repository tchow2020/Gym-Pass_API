import { Prisma, CheckIn } from "generated/prisma";
import { CheckInsRepository } from "../checkInsRepository";
import { randomUUID } from "node:crypto";
import dayjs from "dayjs";


export class InMemoryCheckInsRepository implements CheckInsRepository {
    public items: CheckIn[] = [];

    async findByUserIdOnDate(userId: string, date: Date) {
        const startOfTheDay = dayjs(date).startOf('date');
        const endOfTheDay = dayjs(date).endOf('date');

        const checkOnSameDate = this.items.find((checkIn) => {
            const checkInDate = dayjs(checkIn.created_at);

            const isOnSameDate =
                checkInDate.isAfter(startOfTheDay) && checkInDate.isBefore(endOfTheDay);

            return checkIn.user_Id === userId && isOnSameDate
        })

        if (!checkOnSameDate) {
            return null
        }

        return checkOnSameDate
    }

    async save(checkIn: CheckIn) {
        const checkInIndex = this.items.findIndex((item) => item.id === checkIn.id);

        if (checkInIndex >= 0) {
            this.items[checkInIndex] = checkIn;
        }

        return checkIn;
    }

    async findById(id: string) {
        const checkIn = this.items.find((checkIn) => checkIn.id === id);

        if (!checkIn) {
            return null;
        }

        return checkIn;
    }

    async findManyByUserId(userId: string, page: number) {
        return this.items
            .filter((checkIn) => checkIn.user_Id === userId)
            .slice((page - 1) * 20, page * 20);
    }

    async countByUserId(userId: string) {
        return this.items.filter((checkIn) => checkIn.user_Id === userId).length;
    }

    async create(data: Prisma.CheckInUncheckedCreateInput) {
        const checkIn = {
            id: randomUUID(),
            user_Id: data.user_Id,
            gym_Id: data.gym_Id,
            is_validated: data.is_validated ? new Date(data.is_validated) : null,
            created_at: new Date(),
        }

        this.items.push(checkIn);

        return checkIn;
    }
}
