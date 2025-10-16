import { AnonCredsCredentialMetadataKey } from '@credo-ts/anoncreds'
import { CredentialExchangeRecord, CredentialState } from '@credo-ts/core'
import { ImageSourcePropType } from 'react-native'

import { luminanceForHexColor } from './luminance'

export const isValidAnonCredsCredential = (credential: CredentialExchangeRecord) => {
  return (
    credential &&
    (credential.state === CredentialState.OfferReceived ||
      (Boolean(credential.metadata.get(AnonCredsCredentialMetadataKey)) &&
        credential.credentials.find((c) => c.credentialRecordType === 'anoncreds' || c.credentialRecordType === 'w3c')))
  )
}

export const formatCredentialRole = (input: any) => {
  if (!input || input == null) {
    return ''
  }
  const words: any = input.split('_')
  // Fix for potential issue: ensure words is an array before map/join
  if (!Array.isArray(words)) return input; 
  
  const formattedString: any = words.map((word: any) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')
  return formattedString
}

// 2. Define the function that calls it SECOND
export const updatePresentationFields = (fields: any) => {
  return fields.map((field: any) => {
    if (field.name === 'role') {
      return {
        ...field,
        value: formatCredentialRole(field.value),
      }
    }
    return field
  })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const credentialTextColor = (ColorPalette: any, hex?: string) => {
  const midpoint = 255 / 2
  if ((luminanceForHexColor(hex ?? '') ?? 0) >= midpoint) {
    return ColorPalette.grayscale.darkGrey
  }
  return ColorPalette.grayscale.white
}

export const toImageSource = (source: unknown): ImageSourcePropType => {
  if (typeof source === 'string') {
    return { uri: source as string }
  }
  return source as ImageSourcePropType
}

export const getCredentialIdentifiers = (credential: CredentialExchangeRecord) => {
  return {
    credentialDefinitionId: credential.metadata.get(AnonCredsCredentialMetadataKey)?.credentialDefinitionId,
    schemaId: credential.metadata.get(AnonCredsCredentialMetadataKey)?.schemaId,
  }
}
