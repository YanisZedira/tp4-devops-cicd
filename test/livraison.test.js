import { describe, it, expect } from 'vitest'
import { calculerFrais } from '../src/livraison.js'

describe('calculerFrais', () => {
  it('facture 4,90 € pour un panier inférieur à 50 €', () => {
    expect(calculerFrais(30)).toBe(4.9)
  })

  it('offre la livraison à partir de 50 €', () => {
    expect(calculerFrais(50)).toBe(0)
    expect(calculerFrais(80)).toBe(0)
  })

  it('refuse un montant négatif ou non numérique', () => {
    expect(() => calculerFrais(-1)).toThrow('Montant du panier invalide')
    expect(() => calculerFrais('30')).toThrow('Montant du panier invalide')
  })
})
