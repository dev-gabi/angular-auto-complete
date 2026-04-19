import { ResolveFn } from '@angular/router';

export const moreResolver: ResolveFn<{ id: number, text: string } | undefined> = (route, state) => {
  const id = route.params['id'];

  const data: { id: number, text: string }[] = [{ id: 1, text: "hello there" }, { id: 2, text: "How are you?" }]

  const dataResponse = data.find(d => d.id === +id);

  if (dataResponse)
    return dataResponse;

  return undefined;
};
