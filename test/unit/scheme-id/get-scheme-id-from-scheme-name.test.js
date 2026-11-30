jest.mock('../../../app/scheme-properties/get-schemes', () => ({
  getSchemes: jest.fn()
}))

const { getSchemes } = require('../../../app/scheme-properties/get-schemes')
const { getSchemeIdFromSchemeName } = require('../../../app/scheme-id/get-scheme-id-from-scheme-name')

describe('getSchemeIdFromSchemeName', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('returns the schemeId for a matching scheme name', () => {
    getSchemes.mockReturnValue([
      {
        schemeId: 1,
        schemeName: 'Example Scheme',
        sourceSystem: 'Example Source'
      }
    ])

    expect(getSchemeIdFromSchemeName('Example Scheme')).toBe(1)
  })

  test('returns undefined when the scheme name is not found', () => {
    getSchemes.mockReturnValue([
      {
        schemeId: 1,
        schemeName: 'Example Scheme',
        sourceSystem: 'Example Source'
      }
    ])

    expect(getSchemeIdFromSchemeName('Not a real scheme')).toBeUndefined()
  })

  test('returns undefined when no schemes are available', () => {
    getSchemes.mockReturnValue([])

    expect(getSchemeIdFromSchemeName('Not a real scheme')).toBeUndefined()
  })

  test('gets schemes before searching for the scheme name', () => {
    getSchemes.mockReturnValue([])

    getSchemeIdFromSchemeName('Not a real scheme')

    expect(getSchemes).toHaveBeenCalledTimes(1)
  })
})
