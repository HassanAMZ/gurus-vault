---
guru: refactoring-ui
id: xNMYz74zNHM
title: "Building a Headless Ecommerce Store with Tailwind CSS, Shopify, and Next.js"
date: 20210921
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 33:24
url: https://www.youtube.com/watch?v=xNMYz74zNHM
transcript: youtube-captions
tags: [components, layout, landing-pages, buttons, spacing, images, data, ecommerce, accessibility, performance, graphql, architecture, reliability, formatting, pricing, interaction, consistency, routing, content, checkout]
---

# Building a Headless Ecommerce Store with Tailwind CSS, Shopify, and Next.js

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210921 · 33:24 · [watch](https://www.youtube.com/watch?v=xNMYz74zNHM)

This video builds a headless digital-product store using Tailwind UI, Next.js, and Shopify’s Storefront GraphQL API. It shows how to customize ready-made components, populate product listings and detail pages, generate static routes, and connect a purchase button to Shopify checkout with a loading indicator.

## Lessons

- [2:02](https://www.youtube.com/watch?v=xNMYz74zNHM&t=122s) Combine components from different UI categories when they fit the page, such as a marketing hero above an e-commerce product grid. Why: The storefront needs both a bold introduction and product browsing, so the presenter draws from marketing and e-commerce libraries. #components #layout #landing-pages
- [2:33](https://www.youtube.com/watch?v=xNMYz74zNHM&t=153s) Copy only the parts of a component you need instead of accepting its entire structure. Why: The chosen hero includes navigation, but the project already has a header, so only its main content is retained. #components #layout
- [3:34](https://www.youtube.com/watch?v=xNMYz74zNHM&t=214s) Adapt a hero to a single purchase action by removing the second button and separating the remaining button’s text and price with a divider. Why: The example needs only one button, and its two pieces of content receive separate spans and internal spacing. #buttons #spacing #landing-pages
- [5:06](https://www.youtube.com/watch?v=xNMYz74zNHM&t=306s) Change a product card’s image container to a 4:3 landscape ratio when that better fits the actual product images. Why: The original component uses tall images, which do not suit the assets in this store. #images #components #layout
- [6:37](https://www.youtube.com/watch?v=xNMYz74zNHM&t=397s) Use the visible product-card fields to determine the API query: image, title, price, tag text, and a handle for linking. Why: The presenter inspects what each card displays before selecting the corresponding Shopify fields. #data #components #ecommerce
- [7:09](https://www.youtube.com/watch?v=xNMYz74zNHM&t=429s) Request the first product image with its optimized source and alt text. Why: The listing only needs one image per product, and Shopify provides an optimized image source where possible. #images #accessibility #data
- [8:10](https://www.youtube.com/watch?v=xNMYz74zNHM&t=490s) Fetch product data at build time when the catalog changes infrequently and stock quantities are not a concern. Why: This digital-asset store has a known product list, allowing static pages to display products immediately without a runtime fetch. #performance #ecommerce #data
- [8:41](https://www.youtube.com/watch?v=xNMYz74zNHM&t=521s) Put repeated Storefront API calls behind a helper that accepts a query and an optional variables object. Why: The homepage, product pages, and checkout need different requests but share the same endpoint, headers, and request structure. #graphql #architecture #data
- [9:42](https://www.youtube.com/watch?v=xNMYz74zNHM&t=582s) Add explicit API error handling before turning a happy-path tutorial implementation into a production application. Why: The demonstration assumes every request returns the expected data, and the presenter explicitly warns that this is not production-ready. #reliability #graphql
- [15:20](https://www.youtube.com/watch?v=xNMYz74zNHM&t=920s) Use a shared currency-formatting helper instead of displaying raw API price amounts. Why: Shopify supplies the amount as data, while the interface needs a properly formatted Australian currency value across multiple components. #formatting #pricing #components
- [16:24](https://www.youtube.com/watch?v=xNMYz74zNHM&t=984s) Start a detail page from a complete page example when its overall structure is close, then remove irrelevant sections. Why: The selected example provides the desired product layout, but its navigation, reviews, sharing controls, tabs, and footer are unnecessary here. #components #layout #ecommerce
- [18:26](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1106s) Keep product-image hover behavior consistent between listing and detail pages. Why: The presenter replaces the detail page’s hover label with 75% image opacity to match the homepage treatment. #interaction #consistency #images
- [21:01](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1261s) For statically generated product routes, first enumerate product handles, then fetch each page’s product using its route parameter. Why: Next.js needs both the set of paths to build and the data associated with each individual handle. #routing #data #ecommerce
- [24:04](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1444s) Replace template metadata with real product fields and format timestamps into readable dates. Why: The example substitutes product tags for a version label and formats the update timestamp as day, abbreviated month, and year. #formatting #content #ecommerce
- [25:39](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1539s) Fetch the current product and the related-product candidates in the same GraphQL request. Why: The detail page requires both datasets, and GraphQL allows them to be requested together in one API call. #graphql #performance #data
- [26:44](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1604s) For a small catalog, create a basic related-products list by excluding the current handle and taking the first four remaining products. Why: This simple filter prevents the page from recommending the item already being viewed and limits the section to four cards. #ecommerce #components #data
- [28:18](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1698s) Connect a single-item purchase button to checkout using a product variant ID and a quantity of one. Why: Shopify’s checkout mutation requires variant-based line items and returns the hosted checkout URL used for redirection. #checkout #graphql #ecommerce
- [30:24](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1824s) Show a spinner inside the purchase button while the checkout request is running. Why: The presenter sets a loading state before sending the mutation and conditionally renders a spinning SVG while awaiting the redirect. #buttons #interaction #checkout

## Quotes

- [2:33](https://www.youtube.com/watch?v=xNMYz74zNHM&t=153s) "take what you need remove what you don't"
- [9:42](https://www.youtube.com/watch?v=xNMYz74zNHM&t=582s) "in the real case scenario here you would definitely want to do error handling"
- [32:55](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1975s) "don't be afraid to make customizations this is what they were built for"
