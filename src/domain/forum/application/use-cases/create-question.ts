import { Question } from "../../enterprise/entities/question";
import { UniqueEntityID } from "../../enterprise/entities/value-objects/unique-entity-id";
import { QuestionRepository } from "../repositories/question-repository";

interface CreateQuestionRequest {
    authorId: string;
    title: string;
    content: string;
}


export class CreateQuestionUseCase {

    constructor(
        private questionRepository: QuestionRepository
    ){}

    async execute({ authorId, title, content }: CreateQuestionRequest) {
        const question = Question.create({
            authorId: new UniqueEntityID(authorId),
            title,
            content
        })

        await this.questionRepository.create(question)

        return { 
            question 
        }
    }
}