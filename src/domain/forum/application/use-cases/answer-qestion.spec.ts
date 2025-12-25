import { beforeEach, describe, expect, it } from 'vitest'
import { AnswerQuestionUseCase } from './answer-question'
import { InmemoryAnswerRepository } from '../../../../../test/in-memory-answer-repository'

let inMemoryAnswerRepository: InmemoryAnswerRepository
let sut: AnswerQuestionUseCase

describe('Create Answer', async () => {
    
    beforeEach(() => {
        inMemoryAnswerRepository = new InmemoryAnswerRepository()
        sut = new AnswerQuestionUseCase(inMemoryAnswerRepository)
    })

    it('should be able to create an answer', async () => {
        const answer = await sut.execute({
            instructorId: '1',
            questionId: '1',
            content: 'Nova Resposta'
        })

        expect(answer.content).toEqual('Nova Resposta')
        expect(inMemoryAnswerRepository.items[0].id).toEqual(answer.id)
    })
})