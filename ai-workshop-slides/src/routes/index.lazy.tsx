import { createLazyFileRoute } from '@tanstack/react-router'
import { NetraBackground } from '@netratechai/theme'
import { AiWorkshopDeck } from '@/components/ai-workshop/ai-workshop-deck'

export const Route = createLazyFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <NetraBackground>
      <AiWorkshopDeck />
    </NetraBackground>
  )
}
