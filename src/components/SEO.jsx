import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSreeVriddhi } from '../context/SreeVriddhiContext'

const SITE = 'https://sree-vriddi.vercel.app'
const DEFAULT_TITLE = 'Sree Vriddhi Official Website | About, Asset Information & Contact'
const DEFAULT_DESCRIPTION = 'Official Sree Vriddhi website. Explore the organisation’s approach, asset information, evaluation process, customer support and published terms. Review all details and risks before making a decision.'

const pageMeta = [
  { path: '/', title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  { path: '/about', title: 'About Sree Vriddhi | Our Purpose & Approach', description: 'Learn about Sree Vriddhi, its purpose, operating principles and approach to transparent communication and responsible evaluation.' },
  { path: '/how-it-works', title: 'How It Works | Sree Vriddhi', description: 'Understand the Sree Vriddhi enquiry, verification, evaluation, documentation and follow-up process before proceeding.' },
  { path: '/assets', title: 'Asset Sectors & Opportunities | Sree Vriddhi', description: 'Explore the asset and business sectors described by Sree Vriddhi, including the evaluation considerations and risks associated with each.' },
  { path: '/products', title: 'Product Frameworks & Terms | Sree Vriddhi', description: 'Review Sree Vriddhi product framework information, proposed terms, eligibility and risk disclosures. Availability and terms require independent confirmation.' },
  { path: '/eligibility', title: 'Eligibility Enquiry | Sree Vriddhi', description: 'Read the eligibility information and submit an enquiry to Sree Vriddhi. An enquiry is not an approval or a commitment.' },
  { path: '/why-us', title: 'Why Sree Vriddhi | Service Principles', description: 'Review the service principles, communication approach and evaluation considerations described by Sree Vriddhi.' },
  { path: '/protection', title: 'Protection & Risk Information | Sree Vriddhi', description: 'Understand verification, documentation, risk awareness and customer information published by Sree Vriddhi.' },
  { path: '/gallery', title: 'Gallery | Sree Vriddhi', description: 'Explore the visual identity and gallery of Sree Vriddhi.' },
  { path: '/faq', title: 'Frequently Asked Questions | Sree Vriddhi', description: 'Find answers to common questions about Sree Vriddhi, its process, enquiries, documentation and customer support.' },
  { path: '/insights', title: 'Insights & Educational Resources | Sree Vriddhi', description: 'Read educational information from Sree Vriddhi about assets, verification, documentation and informed decision-making.' },
  { path: '/contact', title: 'Contact Sree Vriddhi | Enquiries & Support', description: 'Find contact and enquiry options for Sree Vriddhi. Get in touch for information about services, processes and customer support.' },
  { path: '/grievances', title: 'Customer Grievances | Sree Vriddhi', description: 'Find the Sree Vriddhi customer grievance channel and information about raising a concern.' },
  { path: '/privacy', title: 'Privacy Policy | Sree Vriddhi', description: 'Read the Sree Vriddhi privacy information and learn how personal information is handled.' },
  { path: '/terms', title: 'Terms & Conditions | Sree Vriddhi', description: 'Review the Sree Vriddhi website terms, conditions, limitations and important notices.' },
]

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export default function SEO() {
  const { pathname } = useLocation()
  const { insights = [], products = [], assetCategories = [] } = useSreeVriddhi()

  useEffect(() => {
    const normalizedPath = pathname.length > 1 ? pathname.replace(/\/$/, '') : '/'
    const isPrivate = /^\/(admin|portal|login)(\/|$)/.test(normalizedPath)
    const isForm = /^\/eligibility(\/|$)/.test(normalizedPath)
    const isArticle = normalizedPath.startsWith('/insights/')
    const isProduct = normalizedPath.startsWith('/products/')
    const isAsset = normalizedPath.startsWith('/assets/')
    const slug = normalizedPath.split('/').filter(Boolean).pop()
    const article = isArticle ? insights.find((item) => item.slug === slug && item.published) : null
    const product = isProduct ? products.find((item) => item.slug === slug) : null
    const asset = isAsset ? assetCategories.find((item) => item.slug === slug) : null
    const match = pageMeta.find((page) => page.path === normalizedPath)

    let title = match?.title || DEFAULT_TITLE
    let description = match?.description || DEFAULT_DESCRIPTION
    if (isArticle && article) {
      title = `${article.title} | Sree Vriddhi Insights`
      description = article.excerpt || DEFAULT_DESCRIPTION
    } else if (isProduct && product) {
      title = `${product.name} | Sree Vriddhi`
      description = `${product.description} Review the proposed framework, eligibility, documentation and risk information before making a decision.`
    } else if (isAsset && asset) {
      title = `${asset.type} | Asset Information | Sree Vriddhi`
      description = `${asset.description} Review the documentation, verification requirements and eligibility considerations published by Sree Vriddhi.`
    } else if (isArticle) {
      title = 'Insights Article | Sree Vriddhi'
    } else if (isProduct) {
      title = 'Product Details | Sree Vriddhi'
    } else if (isAsset) {
      title = 'Asset Details | Sree Vriddhi'
    }

    const canonical = `${SITE}${normalizedPath === '/' ? '/' : normalizedPath}`
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', isPrivate || isForm ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', 'Sree Vriddhi')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', `${SITE}/brand/logo-primary.jpeg`)
    upsertMeta('name', 'twitter:card', 'summary')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertLink('canonical', canonical)

    const websiteSchemaId = 'sree-vriddhi-website-schema'
    let websiteSchema = document.getElementById(websiteSchemaId)
    if (!websiteSchema) {
      websiteSchema = document.createElement('script')
      websiteSchema.id = websiteSchemaId
      websiteSchema.type = 'application/ld+json'
      document.head.appendChild(websiteSchema)
    }
    websiteSchema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Sree Vriddhi',
      alternateName: 'Sree Vriddhi Official Website',
      url: `${SITE}/`
    })

    const schemaId = 'sree-vriddhi-organization-schema'
    let schema = document.getElementById(schemaId)
    if (!schema) {
      schema = document.createElement('script')
      schema.id = schemaId
      schema.type = 'application/ld+json'
      document.head.appendChild(schema)
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Sree Vriddhi',
      url: SITE,
      logo: `${SITE}/brand/logo-primary.jpeg`,
      description: 'Official website of Sree Vriddhi, based in Achampet, Telangana. Explore business information, asset sectors, process and customer support.',
      alternateName: 'Sree Vriddhi Official Website',
      areaServed: { '@type': 'City', name: 'Achampet, Telangana, India' }
    })
  }, [pathname, insights, products, assetCategories])

  return null
}
