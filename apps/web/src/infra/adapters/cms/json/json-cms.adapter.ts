import { z } from 'zod';
import data from '../../../../../content/es-EC/site.json';
import type { CmsPort, SiteContent } from '../../../../domain/ports/cms/cms.port';

const schema = z.object({
  name: z.string().min(1), locale: z.literal('es-EC'),
  contact: z.object({ whatsapp: z.url(), phone: z.string().regex(/^\+[1-9][0-9]{6,14}$/), maps: z.url(), instagram: z.url() }),
  hero: z.object({ line1: z.string(), line2: z.string(), quotes: z.array(z.object({ text: z.string(), author: z.string() })) }),
  services: z.object({ items: z.array(z.object({ number: z.string(), title: z.string(), description: z.string() })).min(1) }),
  faq: z.object({ items: z.array(z.object({ question: z.string(), answer: z.string() })) }),
  seo: z.object({ title: z.string(), description: z.string() }),
});
export class JsonCmsAdapter implements CmsPort {
  read(): SiteContent { schema.parse(data); return data; }
}
