import { CollectionConfig } from 'payload'

const Stores: CollectionConfig = {
  slug: 'stores',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'location',
      type: 'relationship',
      relationTo: 'locations',
      hasMany: false,
    },
  ],
}

export { Stores }
