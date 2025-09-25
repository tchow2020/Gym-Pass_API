import { Prisma, CheckIn } from "generated/prisma";
import { CheckInsRepository } from "../checkInsRepository";
import { randomUUID } from "node:crypto";


export class InMemoryCheckInsRepository implements CheckInsRepository {
    public items: CheckIn[] = [];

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
