import { object, z } from 'zod';

const taskValidationSchema = z.object({
  title: z.string().required('Title is required'),
  description:  z.string().required('Title is required'),
  priority:  z.string().required('Priority is required'),
   etimatedHours: z.number().required('Title is required'),
});

export default taskValidationSchema
