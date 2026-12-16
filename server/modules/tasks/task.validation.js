import { object, z } from 'zod';

const taskValidationSchema = z.object({
  title: z.string('Title is required'),
  description:  z.string('Title is required'),
  priority:  z.string('Priority is required'),
   etimatedHours: z.number('Title is required'),
});

export default taskValidationSchema
