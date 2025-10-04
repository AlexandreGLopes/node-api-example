import { z } from 'zod';
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';

extendZodWithOpenApi(z);

const ItemSchema = z.object({
  id: z.string(),
  sku: z.string(),
  ean: z.string(),
  refId: z.string(),
  unitMultiplier: z.number().min(1).default(1),
  measurementUnit: z.string(),
  targetPrice: z.number().min(0),
  itemPrice: z.number().min(0),
  discountPrice: z.number().min(0),
  productId: z.string(),
  sellerId: z.string(),
  categoryId: z.string()
});

const ClientDataSchema = z.object({
  // adicionado apos conversa com itamar
  costumerid: z.string(),
  email: z.string().email(),
  document: z.string(),
  corporateDocument: z.string().optional(),
  stateInscription: z.string().optional(),
  documentType: z.string(),
  country: z.string(),
  state: z.string(),
  city: z.string(),
  neighborhood: z.string(),
  postalCode: z.string(),
  street: z.string()
});

const SlaCandidateSchema = z.object({
  slaId: z.string(),
  name: z.string(),
  price: z.number().min(0)
});

const FreightSchema = z.object({
  mode: z.enum(['auto', 'manual']).default('auto'),
  slaPreferredId: z.string().nullable().optional(),
  slaCandidates: z.array(SlaCandidateSchema).min(1, "Pelo menos um SLA candidate é obrigatório")
});

export const TaxPrefetchSchema = z.object({
    salesChannel: z.string(),
    items: z.array(ItemSchema).min(1, "Pelo menos um item é obrigatório"),
    clientData: ClientDataSchema,
    cartKey: z.string().optional(),
    freight: FreightSchema
}).openapi({
    title: 'TaxPrefetch',
    description: 'Dados necessários para aquecer o cache de listagem'
});

export type TaxPrefetch = z.infer<typeof TaxPrefetchSchema>;