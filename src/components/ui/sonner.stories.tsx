import type { Meta, StoryObj } from '@storybook/react-vite';
import { toast, Toaster } from 'sonner';

import { Button } from './button';

const meta = {
  title: 'UI/Sonner',
  component: Toaster,
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
    },
    richColors: {
      control: 'boolean',
    },
    closeButton: {
      control: 'boolean',
    },
    expand: {
      control: 'boolean',
    },
  },
  args: {
    position: 'bottom-right',
    richColors: true,
    closeButton: true,
    expand: false,
  },
} satisfies Meta<typeof Toaster>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => toast('Patient record updated')}>Default</Button>

        <Button variant="secondary" onClick={() => toast.success('Patient saved successfully')}>
          Success
        </Button>

        <Button variant="destructive" onClick={() => toast.error('Failed to save patient')}>
          Error
        </Button>

        <Button
          variant="outline"
          onClick={() => toast.warning('Patient information is incomplete')}
        >
          Warning
        </Button>

        <Button variant="outline" onClick={() => toast.info('New patient information received')}>
          Info
        </Button>
      </div>
    </>
  ),
};

export const Loading: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />
      <Button
        onClick={() => {
          const id = toast.loading('Saving patient information...');

          setTimeout(() => {
            toast.success('Patient information saved', { id });
          }, 2000);
        }}
      >
        Show loading toast
      </Button>
    </>
  ),
};
