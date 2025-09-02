import {defineField, defineType} from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Menu Category',
  type: 'document', // database table
  fields: [
    defineField({ // database columns/attributes
      name: 'name',
      type: 'string',
      title: "Category Name",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "image",
      validation: (rule) => rule.required()
    })
  ],
})