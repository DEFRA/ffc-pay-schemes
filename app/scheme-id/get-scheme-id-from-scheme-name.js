const { getSchemes } = require('../scheme-properties/get-schemes')

const getSchemeIdFromSchemeName = (schemeName) => {
  const matchingScheme = getSchemes().find((scheme) => scheme.schemeName === schemeName)
  return matchingScheme?.schemeId
}

module.exports = {
  getSchemeIdFromSchemeName
}
