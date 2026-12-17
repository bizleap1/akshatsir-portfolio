export interface Role {
    title: string;
    company: string;
    period: string;
    place: string;
    desc: string;
}

/** Work history exactly as listed on Akshat Soni's LinkedIn profile (newest first). */
export const experience: Role[] = [
    {
        title: 'Co-Founder & CEO',
        company: 'Bizleap',
        period: 'March 2023 – Present',
        place: 'Nagpur, Maharashtra',
        desc:
            'Leads Bizleap, a digital marketing and media company that helps businesses grow sales and revenue with SEO, social media ' +
            'marketing, content strategy and data-driven solutions, for an expanding client base across India.',
    },
    {
        title: 'Outreach Specialist',
        company: 'Clearout',
        period: 'February 2023 – March 2023',
        place: 'Nagpur, Maharashtra',
        desc:
            'Worked as a customer relationship manager: maintained and nurtured long-term customer and client relationships and ' +
            'oversaw the client relationship team.',
    },
    {
        title: 'Business Development Manager',
        company: 'Vidharbha Professional Academy',
        period: 'December 2022 – March 2023',
        place: 'Nagpur, Maharashtra',
        desc: 'Handled the academy’s fieldwork, promotions and marketing.',
    },
    {
        title: 'Vice President of International Opportunity',
        company: 'JCI India',
        period: 'November 2021 – January 2023',
        place: 'Nagpur, Maharashtra',
        desc:
            'Worked on 15+ charitable events, two of which received national-level recognition, and led a group of 15 people. ' +
            'Won the Mr. MIDCON award for exceptional performance at Midcon 2021, a competition between three states.',
    },
    {
        title: 'Business Development Executive',
        company: 'Kailash Masale',
        period: 'May 2022 – December 2022',
        place: 'Nagpur',
        desc:
            'Made sales calls, ran promotions and marketing, handled social media and WhatsApp marketing, and helped the company ' +
            'close deals worth lakhs of rupees.',
    },
    {
        title: 'Customer Relationship Management Manager',
        company: 'Infinite Space India',
        period: 'January 2022 – February 2022',
        place: 'Nagpur, Maharashtra',
        desc: 'Managed customer relationships for the company.',
    },
];