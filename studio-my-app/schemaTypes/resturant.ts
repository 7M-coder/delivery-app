import {defineField, defineType} from 'sanity'

export const resturant = defineType({
  name: 'resturant',
  title: 'Resturant',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: "Resturant Name",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'string',
      title: "Description",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: "Resturant Image",
    }),
    defineField({
      name: 'lat',
      type: 'number',
      title: "Resturant Latitude"
    }),
    defineField({
      name: 'long',
      type: 'number',
      title: "Resturant Longtitude",

    }),
    defineField({
      name: "address",
      type: "string",
      title: "Resturant Address",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "rating",
      type: "number",
      title: "Rating",
      validation: (rule)=> rule.required().min(1).max(5).error("Please enter a value between 1 and 5.")
    }),
    defineField({
      name: "type",
      type: "reference",
      title: "Category",
      validation: (rule) => rule.required(),
      to: [{type: "category"}]
    }),
    defineField({
      name: "dishes",
      type: "array",
      title: "Dishes",
      of: [ {type: "reference", to: [{type: "dish"}]} ]
    })
  ],
})