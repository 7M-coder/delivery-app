import {defineField, defineType} from 'sanity'

export const dish = defineType({
  name: 'dish',
  title: 'Dish',
  type: 'document', // database table
  fields: [
    defineField({ // database columns/attributes
      name: 'name',
      type: 'string',
      title: "Dish Name",
      validation: (rule) => rule.required(),
    }),
    defineField({ 
      name: 'description',
      type: 'string',
      title: "Description",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "price",
      type: "number",
      title: "Price",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "image",
      title: "Image",
      validation: (rule) => rule.required(),
    }),
  ],
})