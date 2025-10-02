import type { Meta, StoryObj } from '@storybook/react'
import { Heading, Text, Caption, Link } from './Typography'

const meta: Meta<typeof Heading> = {
  title: 'UI/Typography',
  component: Heading,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Typography components for consistent text styling throughout the application.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const HeadingShowcase: Story = {
  render: () => (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Heading as="h1" size="6xl">
          Display Heading
        </Heading>
        <Text size="lg" color="muted">
          6xl size - Perfect for hero sections
        </Text>
      </div>

      <div>
        <Heading as="h1" size="5xl">
          Page Title
        </Heading>
        <Text color="muted">5xl size - Main page headings</Text>
      </div>

      <div>
        <Heading as="h2" size="4xl">
          Section Heading
        </Heading>
        <Text color="muted">4xl size - Major section headings</Text>
      </div>

      <div>
        <Heading as="h3" size="3xl">
          Subsection Heading
        </Heading>
        <Text color="muted">3xl size - Subsection headings</Text>
      </div>

      <div>
        <Heading as="h4" size="2xl">
          Component Heading
        </Heading>
        <Text color="muted">2xl size - Component and card headings</Text>
      </div>

      <div>
        <Heading as="h5" size="xl">
          Small Heading
        </Heading>
        <Text color="muted">xl size - Small headings and labels</Text>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all heading sizes and their typical use cases',
      },
    },
  },
}

export const TextShowcase: Story = {
  render: () => (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Text size="xl" weight="medium">
          Large Text
        </Text>
        <Text color="muted">xl size - Prominent body text</Text>
      </div>

      <div>
        <Text size="lg">Large Body Text</Text>
        <Text color="muted">lg size - Large body text for emphasis</Text>
      </div>

      <div>
        <Text>Regular Body Text</Text>
        <Text color="muted">base size - Standard body text (default)</Text>
      </div>

      <div>
        <Text size="sm">Small Text</Text>
        <Text color="muted">sm size - Secondary information</Text>
      </div>

      <div>
        <Text size="xs">Extra Small Text</Text>
        <Text color="muted">xs size - Fine print and metadata</Text>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all text sizes and their typical use cases',
      },
    },
  },
}

export const ColorShowcase: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <div>
        <Heading size="2xl" color="primary">
          Primary Color Heading
        </Heading>
        <Text color="primary">Primary color text - Main content</Text>
      </div>

      <div>
        <Heading size="2xl" color="secondary">
          Secondary Color Heading
        </Heading>
        <Text color="secondary">Secondary color text - Supporting content</Text>
      </div>

      <div>
        <Heading size="2xl" color="muted">
          Muted Color Heading
        </Heading>
        <Text color="muted">Muted color text - Less important information</Text>
      </div>

      <div>
        <Text color="success">Success text - Positive messages</Text>
        <Text color="error">Error text - Error messages and warnings</Text>
        <Text color="warning">Warning text - Caution and alerts</Text>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all color variants for text and headings',
      },
    },
  },
}

export const WeightShowcase: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <Text weight="normal">Normal weight text</Text>
      <Text weight="medium">Medium weight text</Text>
      <Text weight="semibold">Semibold weight text</Text>
      <Text weight="bold">Bold weight text</Text>

      <div className="mt-6">
        <Heading weight="normal">Normal weight heading</Heading>
        <Heading weight="medium">Medium weight heading</Heading>
        <Heading weight="semibold">Semibold weight heading (default)</Heading>
        <Heading weight="bold">Bold weight heading</Heading>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all font weight variants',
      },
    },
  },
}

export const CaptionShowcase: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <div>
        <Caption>Default caption text</Caption>
        <Text size="sm" color="muted">
          xs size, normal weight, muted color
        </Text>
      </div>

      <div>
        <Caption size="sm" weight="medium">
          Medium caption text
        </Caption>
        <Text size="sm" color="muted">
          sm size, medium weight, muted color
        </Text>
      </div>

      <div>
        <Caption color="primary">Primary caption</Caption>
        <Caption color="secondary">Secondary caption</Caption>
        <Caption color="muted">Muted caption</Caption>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of caption component variants for small text',
      },
    },
  },
}

export const LinkShowcase: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <div>
        <Link href="#" underline="hover">
          Default link (hover underline)
        </Link>
      </div>

      <div>
        <Link href="#" underline="always">
          Always underlined link
        </Link>
      </div>

      <div>
        <Link href="#" underline="none">
          No underline link
        </Link>
      </div>

      <div className="space-x-4">
        <Link href="#" size="sm">
          Small link
        </Link>
        <Link href="#" size="base">
          Base link
        </Link>
        <Link href="#" size="lg">
          Large link
        </Link>
      </div>

      <div className="space-x-4">
        <Link href="#" weight="normal">
          Normal weight
        </Link>
        <Link href="#" weight="medium">
          Medium weight (default)
        </Link>
        <Link href="#" weight="semibold">
          Semibold weight
        </Link>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of link component variants and styles',
      },
    },
  },
}

export const RealWorldExample: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <div>
        <Heading as="h1" size="4xl">
          Activity Finder
        </Heading>
        <Text size="lg" color="secondary">
          Discover and book local sports activities in your area
        </Text>
      </div>

      <div className="bg-white p-6 rounded-card shadow-card">
        <Heading as="h2" size="2xl" className="mb-4">
          FitLife Sports Center
        </Heading>
        <Text className="mb-2">
          A premier sports facility offering tennis, basketball, and swimming activities. Located in
          downtown with convenient parking and modern equipment.
        </Text>
        <Caption>123 Main Street, Downtown • 0.5 miles away</Caption>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center">
            <Text weight="medium">Tennis Lessons</Text>
            <Text size="sm" color="primary" weight="semibold">
              $45/session
            </Text>
          </div>
          <Caption>Mon, Wed, Fri • 6:00 PM - 7:00 PM</Caption>
        </div>

        <div className="mt-4">
          <Link href="#" size="sm">
            View all activities →
          </Link>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Real-world example showing typography components used together in a typical card layout',
      },
    },
  },
}
