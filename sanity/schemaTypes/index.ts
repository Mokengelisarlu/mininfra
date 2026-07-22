import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'
import {projectType} from './projectType'
import {settingsType} from './settingsType'
import {ministerType} from './ministerType'
import {cabinetMemberType} from './cabinetMemberType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blockContentType, categoryType, postType, authorType, projectType, settingsType, ministerType, cabinetMemberType],
}
