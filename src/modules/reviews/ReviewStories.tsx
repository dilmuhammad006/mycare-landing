import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'
import { StoryVideo } from './StoryVideo'

interface Story { title: string, tags: string[] }

// YouTube Shorts in the same order as `reviewsPage.stories`
const VIDEO_IDS = ['lFxzPzF1Fh4', '1dD7AsVeMy8', 'zdseAUVJ5Kk']

export const ReviewStories = () => {
  const t = useTranslations('reviewsPage')
  const stories = t.raw('stories') as Story[]

  // Phones: a swipeable row with the caption over the photo. From md up: a grid with the caption under it.
  return (
    <section aria-label={t('storiesLabel')} className="mx-auto max-w-[1232px] pb-16 md:px-4 md:pb-24">
      <RevealGroup
        as="ul"
        stagger={0.08}
        className={`
          flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4
          [scrollbar-width:none]
          md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0
          lg:grid-cols-3
          [&::-webkit-scrollbar]:hidden
        `}
      >
        {stories.map((story, i) => (
          <li
            key={story.title}
            data-reveal
            className={`
              relative w-[220px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-white
              md:w-auto md:rounded-[28px] md:border md:border-[#EEF0F3] md:p-2
            `}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#F3F5F6] md:rounded-[20px]">
              <StoryVideo videoId={VIDEO_IDS[i % VIDEO_IDS.length]!} title={story.title} />
              <div
                aria-hidden
                className={`
                  pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent
                  md:hidden
                `}
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 md:static md:px-4 md:pt-6 md:pb-5">
              <h2 className={`
                font-inter mb-1 text-[16px] leading-6 font-semibold tracking-[-0.48px] text-white
                md:mb-2 md:text-[18px] md:leading-7 md:tracking-[-0.54px] md:text-[#0F1115]
              `}
              >
                {story.title}
              </h2>
              <p className={`
                font-inter text-[12px] leading-4 tracking-[-0.24px] text-white/75
                md:text-[14px] md:leading-5 md:tracking-[-0.42px] md:text-[#50576B]
              `}
              >
                {story.tags.join(' · ')}
              </p>
            </div>
          </li>
        ))}
      </RevealGroup>
    </section>
  )
}
