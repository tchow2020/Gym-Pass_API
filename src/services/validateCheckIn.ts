import { CheckIn } from "generated/prisma";
import { CheckInsRepository } from "@/repositories/checkInsRepository";
import { ResourceNotFoundError } from "./errors/resourceNotFoundError";
import dayjs from "dayjs";
import { LateCheckInValidationError } from "./errors/lateCheckInValidationError";

interface CheckInValidateServiceRequest {
    checkInId: string,
}

interface CheckInValidateServiceResponse {
    checkIn: CheckIn,
}

export class ValidateCheckInService {
    constructor(
        private checkInsRepository: CheckInsRepository,
    ) { }

    async execute({ checkInId }: CheckInValidateServiceRequest): Promise<CheckInValidateServiceResponse> {
        const checkIn = await this.checkInsRepository.findById(checkInId);

        if (!checkIn) {
            throw new ResourceNotFoundError();
        }

        const distanceInMinutesFromCreation = dayjs(new Date()).diff(
            checkIn.created_at, 'minutes');

        if (distanceInMinutesFromCreation > 20) {
            throw new LateCheckInValidationError();
        }

        checkIn.is_validated = new Date();

        await this.checkInsRepository.save(checkIn);

        return {
            checkIn,
        }
    }
}