import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    // ─── SKILLS ──────────────────────────────────
    defineField({
      name: 'engineeringSkills',
      title: 'Engineering Skills',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Shown as teal tags in the Skills section',
    }),
    defineField({
      name: 'aiSoftwareSkills',
      title: 'AI & Software Skills',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Shown as amber tags in the Skills section',
    }),

    // ─── ABOUT STATS ────────────────────────────
    defineField({
      name: 'stats',
      title: 'About Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', title: 'Value', type: 'string' },
            { name: 'label', title: 'Label', type: 'string' },
          ],
          preview: {
            select: { title: 'value', subtitle: 'label' },
          },
        },
      ],
      description: 'The three stat numbers shown in the About section',
      validation: (Rule) => Rule.max(3),
    }),

    // ─── CONTACT INFO ───────────────────────────
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g. Constanta, Romania · Open to remote EU',
    }),
    defineField({
      name: 'availabilityText',
      title: 'Availability Text',
      type: 'text',
      rows: 2,
      description: 'Short text shown below "Let\'s Talk" heading',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
