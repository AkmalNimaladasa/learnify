# Lanka Market roadmap

Today the market is a **local-first practice world**: sample listings, your own listings, escrow, orders, ratings and a wallet, all with play money saved on the device. Practice buyers are simulated and labelled as such. Nothing here moves real money.

To become a real marketplace that Sri Lankans can earn from, it needs:

1. **Accounts and shared data.** Supabase (Code Prodigy already uses it) with tables for profiles, listings, orders, messages, reviews. Row-level security so users only edit their own rows.
2. **Real payments.** A licensed Sri Lankan payment gateway (card, bank transfer, LankaQR) with held-funds escrow. Needs a legal entity and regulator compliance. Never handle card data in this app.
3. **Photos.** Image upload to storage with size limits and moderation.
4. **Trust and safety.** Phone verification, reporting, dispute flow, banned-goods policy, seller ratings that cannot be self-posted.
5. **Delivery.** Courier integrations and tracking for goods; milestone approvals for freelance work.
6. **Local language.** Sinhala and Tamil UI, LKR-first pricing, optional USD for overseas clients.
7. **Growth.** Export-ready seller tools (packaging, certification guides), freelancer payouts in foreign currency.
