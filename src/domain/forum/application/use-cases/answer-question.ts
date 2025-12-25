import { Answer } from "../../enterprise/entities/answer";
import { UniqueEntityID } from "../../enterprise/entities/value-objects/unique-entity-id";
import { AnswerRepository } from "../repositories/answer-repository";

interface AnswerQuestionRequest {
    instructorId: string;
    questionId: string;
    content: string;
}


export class AnswerQuestionUseCase {

    constructor(
        private answerRepository: AnswerRepository
    ){}

    execute({ instructorId, questionId, content }: AnswerQuestionRequest) {
        const answer = Answer.create({
            content,
            authorId: new UniqueEntityID(instructorId),
            questionId: new UniqueEntityID(questionId),
        })
        return answer
    }
}