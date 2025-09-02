import {defineField, defineType} from 'sanity'

export const featured = defineType({
  name: 'featured',
  title: 'Featured',
  type: 'document', // database table
  fields: [
    defineField({ // database columns/attributes
      name: 'name',
      type: 'string',
      title: "Fetured Category Name",
      validation: (rule) => rule.required(),
    }),
    defineField({ 
      name: 'description',
      type: 'string',
      title: "Description",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "resturants",
      type: "array",
      title: "Resturants",
      of: [{
        type: "reference",
        to: [
          {
            type: "resturant"
          }
        ]
      }]
    }),
    defineField({
      name: "image",
      type: "image",
      title: "Image",
    }),
  ],
})