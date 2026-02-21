import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders style attributes from style prop', () => {
    render(<Button style={{ margin: '0 5px' }}>Styled button</Button>);

    expect(screen.getByRole('button')).toHaveStyle({ margin: '0 5px' });
  });
});
