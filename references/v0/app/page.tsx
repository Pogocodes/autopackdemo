import { HomeHero } from '@/components/home/home-hero'
import { HomeCategories } from '@/components/home/home-categories'
import { HomeFinder } from '@/components/home/home-finder'
import { HomeFeatured } from '@/components/home/home-featured'
import { HomeIndustries } from '@/components/home/home-industries'
import { HomeCapability } from '@/components/home/home-capability'
import { HomeClients } from '@/components/home/home-clients'
import { EnquiryBand } from '@/components/site/primitives'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeCategories />
      <HomeFinder />
      <HomeFeatured />
      <HomeIndustries />
      <HomeCapability />
      <HomeClients />
      <EnquiryBand />
    </>
  )
}
