import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './Card'
import { Button } from './Button'
import { Text } from './Typography'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A flexible card component for displaying content with different variants and padding options. Perfect for provider + venue displays.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'elevated', 'outlined'],
      description: 'The visual style variant of the card',
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
      description: 'The padding inside the card',
    },
    hover: {
      control: { type: 'boolean' },
      description: 'Enables hover effects',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <div>
        <h3 className="text-lg font-semibold mb-2">Card Title</h3>
        <p className="text-secondary-600">This is a default card with some content.</p>
      </div>
    ),
  },
}

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <div>
        <h3 className="text-lg font-semibold mb-2">Elevated Card</h3>
        <p className="text-secondary-600">This card has an elevated shadow.</p>
      </div>
    ),
  },
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <div>
        <h3 className="text-lg font-semibold mb-2">Outlined Card</h3>
        <p className="text-secondary-600">This card has a border instead of shadow.</p>
      </div>
    ),
  },
}

export const WithHover: Story = {
  args: {
    hover: true,
    children: (
      <div>
        <h3 className="text-lg font-semibold mb-2">Hover Card</h3>
        <p className="text-secondary-600">Hover over this card to see the effect.</p>
      </div>
    ),
  },
}

export const ComposedCard: Story = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Activity Provider</CardTitle>
          <CardDescription>Local Sports Center - Downtown Location</CardDescription>
        </CardHeader>
        <CardContent>
          <Text size="sm" color="secondary">
            Offering tennis, basketball, and swimming activities. Located in the heart of downtown
            with easy parking access.
          </Text>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-badge">
              Tennis
            </span>
            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-badge">
              Basketball
            </span>
            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-badge">
              Swimming
            </span>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="primary" size="sm">
            View Activities
          </Button>
          <Button variant="ghost" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
}

export const ProviderVenueCard: Story = {
  args: {
    hover: true,
    className: 'w-80',
    children: (
      <>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>FitLife Sports Center</CardTitle>
              <CardDescription>123 Main St, Downtown • 0.5 miles away</CardDescription>
            </div>
            <div className="text-right">
              <Text size="sm" weight="semibold" color="primary">
                4.8 ⭐
              </Text>
              <Text size="xs" color="muted">
                (124 reviews)
              </Text>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-secondary-50 rounded-lg hover:bg-secondary-100 cursor-pointer transition-colors">
              <Text size="sm" weight="medium">
                Tennis Lessons
              </Text>
              <Text size="xs" color="muted">
                Mon, Wed, Fri • 6:00 PM - 7:00 PM • $45/session
              </Text>
            </div>
            <div className="p-3 bg-secondary-50 rounded-lg hover:bg-secondary-100 cursor-pointer transition-colors">
              <Text size="sm" weight="medium">
                Basketball Training
              </Text>
              <Text size="xs" color="muted">
                Tue, Thu • 7:00 PM - 8:30 PM • $35/session
              </Text>
            </div>
            <div className="p-3 bg-secondary-50 rounded-lg hover:bg-secondary-100 cursor-pointer transition-colors">
              <Text size="sm" weight="medium">
                Swimming Classes
              </Text>
              <Text size="xs" color="muted">
                Daily • Various times • $30/session
              </Text>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="primary" size="sm" className="flex-1">
            Book Now
          </Button>
          <Button variant="ghost" size="sm">
            View Provider
          </Button>
        </CardFooter>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of a provider + venue card as it would appear in search results',
      },
    },
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4">
        <Card className="w-64">
          <CardHeader>
            <CardTitle>Default Card</CardTitle>
            <CardDescription>Standard shadow</CardDescription>
          </CardHeader>
          <CardContent>
            <Text size="sm">Default card content with standard styling.</Text>
          </CardContent>
        </Card>

        <Card variant="elevated" className="w-64">
          <CardHeader>
            <CardTitle>Elevated Card</CardTitle>
            <CardDescription>Enhanced shadow</CardDescription>
          </CardHeader>
          <CardContent>
            <Text size="sm">Elevated card with stronger shadow.</Text>
          </CardContent>
        </Card>

        <Card variant="outlined" className="w-64">
          <CardHeader>
            <CardTitle>Outlined Card</CardTitle>
            <CardDescription>Border instead of shadow</CardDescription>
          </CardHeader>
          <CardContent>
            <Text size="sm">Outlined card with border styling.</Text>
          </CardContent>
        </Card>
      </div>

      <Card hover className="w-64">
        <CardHeader>
          <CardTitle>Hover Card</CardTitle>
          <CardDescription>Interactive hover effects</CardDescription>
        </CardHeader>
        <CardContent>
          <Text size="sm">Hover over this card to see the effect.</Text>
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all card variants and hover effects',
      },
    },
  },
}
