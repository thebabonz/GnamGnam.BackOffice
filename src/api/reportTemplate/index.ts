import type { Paginated } from 'src/types/common';
import type { TemplateType, TemplateCmpType, TemplatePaginatedRequest } from 'src/types/template';

import instance from 'src/api/client';

export function get(pq: TemplatePaginatedRequest): Promise<Paginated<TemplateCmpType>> {
  return instance.post(`template/get`, pq).then((res) => res.data);
}

export function getSingle(id: string): Promise<TemplateType> {
  return instance
    .get(`template/${id}`)
    .then((res: any) => res.data)
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function remove(id: string): Promise<void> {
  return instance
    .delete(`template/${id}`)
    .then(() => {
      console.log('rimosso template');
    })
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function edit(id: string, bd: TemplateType): Promise<Partial<TemplateType>> {
  return instance
    .put(`template/${id}`, bd)
    .then((res: any) => res.data)
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function add(newTemplate: TemplateType): Promise<TemplateType> {
  return instance
    .post(`template`, newTemplate)
    .then((res: any) => res.data)
    .catch((err: any) => {
      // Something is Wrong
    });
}
