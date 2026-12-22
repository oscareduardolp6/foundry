import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { App } from './App';
import { createProductionDeps } from './dependencies';

it('arranca con las dependencias de producción', async () => {
  render(<App deps={createProductionDeps()} />);
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(__APP_NAME__);
  expect(await screen.findByRole('region', { name: 'Pendientes' })).toBeInTheDocument();
});
