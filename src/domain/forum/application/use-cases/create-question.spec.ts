import { beforeEach, expect, it, test } from 'vitest'
import { CreateQuestionUseCase } from './create-question'
import { describe } from 'node:test'
import { InMemoryQuestionRepository } from '../../../../../test/in-memory-question-repository'

let inMemoryQuestionsRepository: InMemoryQuestionRepository
let sut: CreateQuestionUseCase

describe('Create question', () => {

    beforeEach(() => {
        inMemoryQuestionsRepository = new InMemoryQuestionRepository()
        sut = new CreateQuestionUseCase(inMemoryQuestionsRepository)
    })


    it('should be able to create a question', async () => {

        const { question } = await sut.execute({
            authorId: '1',
            title: 'Nova Pergunta ?',
            content: 'Conteudo da pergunta'
        })


        expect(question.id).toBeTruthy()
        expect(inMemoryQuestionsRepository.items[0].id).toEqual(question.id)
    })
})