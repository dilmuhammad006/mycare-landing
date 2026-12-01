import type { RegistrationKind } from './config'
import { PlacesPanel } from './PlacesPanel'
import { RegistrationForm } from './RegistrationForm'

// Partner sign-up (clinic, pharmacy, laboratory): the form, and nearby places of that kind beside it.
// The list column scrolls on its own so it never outgrows the form; its padding leaves room for the card shadows.
export const RegistrationPage = ({ kind }: { kind: RegistrationKind }) => (
  <section className="mx-auto grid max-w-[1200px] gap-10 px-4 pt-6 pb-16 md:pt-10 md:pb-24 lg:grid-cols-2 lg:gap-6">
    <RegistrationForm kind={kind} />
    <div className={`
      lg:sticky lg:top-28 lg:-mx-4 lg:max-h-[calc(100vh-140px)] lg:self-start lg:overflow-y-auto lg:px-4 lg:pb-10
      lg:[scrollbar-width:none]
      [&::-webkit-scrollbar]:hidden
    `}
    >
      <PlacesPanel kind={kind} />
    </div>
  </section>
)
