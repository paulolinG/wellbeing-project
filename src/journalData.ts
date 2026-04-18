export type Category = 'Travel' | 'Hobbies' | 'Student Life' | 'Food';

export const ALL_CATEGORIES: Category[] = ['Travel', 'Hobbies', 'Food'];

export interface JournalEntry {
  id: string;
  date: string;
  location: string;
  title: string;
  description: string;
  imageUrls: string[];
  category: Category;
}

export const travelMemories: JournalEntry[] = [
  {
    id: "1",
    category: "Travel",
    date: "July 2024",
    location: "Carribean Islands",
    title: "Carribean Cruise",
    description: `I went on a cruise to the Caribbean with my family during the summer. 
    During the trip, I was able to experience Caribbean culture, cuisine, and much more.  
    It allowed me to clear my mind and focus my energy on taking in the scenic views.

    The photos showcase my experience on some of the islands I went to. 
    `,
    imageUrls: [
      "/images/carribean-cruise/cruise_1.jpg",
      "/images/carribean-cruise/cruise_2.jpg",
      "/images/carribean-cruise/cruise_3.jpg",
      "/images/carribean-cruise/cruise_4.jpg",
      "/images/carribean-cruise/cruise_5.jpg"
    ]
  },
  {
    id: "2",
    category: "Travel",
    date: "July 2024",
    location: "Kennedy Space Center, Florida",
    title: "A Trip to Florida",
    description: `I went to visit the Kennedy Space Center with my family during the summer. 
    Looking at the rockets, I was blown away by human innovation. 
    It reminded me of how resilient humans can be to achieve a common goal. 
    I also went to the surrounding beaches near the station.`,
    imageUrls: [
      "/images/space-station/space_station_1.jpg",
      "/images/space-station/space_station_2.jpg",
      "/images/space-station/space_station_3.jpg",
      "/images/space-station/space_station_4.jpg",
    ]
  },
  {
    id: "3",
    category: "Travel",
    date: "August 2024",
    location: "Sea World, Orlando",
    title: "A Trip to Sea World",
    description: `On my trip to Sea World, my family and I were able to see multiple types of aquatic life, including 
    exotic fishes, manta rays, dolphins, whales, penguins, and more. 
    I felt energized by the sea creatures that I don't get to see in my daily life.
    `,
    imageUrls: [
      "/images/sea-world/sea_world_1.jpg",
      "/images/sea-world/sea_world_2.jpg",
      "/images/sea-world/sea_world_3.jpg",
      "/images/sea-world/sea_world_4.jpg",
      "/images/sea-world/sea_world_6.jpg",
      "/images/sea-world/sea_world_7.jpg",
    ]
  },
  {
    id: "4",
    category: "Travel",
    date: "August 2022",
    location: "Korea ",
    title: "Graduation Trip",
    description: `My friends and I went to Korea for our high-school graduation trip. 
    We went to Seoul, Gangnam, Busan, and Jeju Island. We experienced the delicious cuisine and the 
    rich history and infrastructure Korea has to offer. We visited modern shipping districts, historic temples,
    and vibrant neighbourhoods. It was an amazing bonding experience for our friend group.
    `,
    imageUrls: [
      "/images/korea/korea_1.jpg",
      "/images/korea/korea_2.jpg",
      "/images/korea/korea_3.jpg",
      "/images/korea/korea_4.jpg",
      "/images/korea/korea_5.jpg",
    ]
  },
  {
    id: "5",
    category: "Travel",
    date: "July 2019",
    location: "Banff + Jasper, Albera",
    title: "Road Trip to Banff",
    description: `I went on a road trip from Jasper to Banff with my family and friends. 
    I went on multiple hikes, saw incredible wildlife and scenery, and engaged in various fun activites like canoeing.
    Interacting with nature made me feel refreshed and relieved me of my stresses.`,
    imageUrls: [
      "/images/banff/banff_1.jpg",
      "/images/banff/banff_2.jpg",
      "/images/banff/banff_4.jpg",
      "/images/banff/banff_5.jpg",
      "/images/banff/banff_6.jpg",
    ]
  },
  {
    id: "6",
    category: "Hobbies",
    date: "December 2024",
    location: "Cypress Mountain, BC",
    title: "Snowboarding",
    description: `I went snowboarding at Cypress for the entire day. I was exhausted, but felt
    triumphant after making it down runs I couldn't do before. I love feeling the rush and 
    exhilaration that snowboarding provides.`,
    imageUrls: [
      "/images/snowboard/snowboard_1.jpg",
      "/images/snowboard/snowboard_2.jpg",
      "/images/snowboard/snowboard_3.jpg",
    ]
  },
  {
    id: "7",
    category: "Hobbies",
    date: "July 2025",
    location: "Vancouver, BC",
    title: "MSI 2025",
    description: `I went to watch the MSI 2025 League of Legends tournament hosted in Vancouver. 
    As a longtime fan of e-sports and gaming, this was a dream come true. I got to watch my favourite players play up close. 
    I hope to attend more of these events in the future.`,
    imageUrls: [
      "/images/msi/msi_1.jpg",
      "/images/msi/msi_2.jpg",
      "/images/msi/msi_3.jpg",
    ]
  },
  {
    id: "8",
    category: "Hobbies",
    date: "July 2025",
    location: "Vancouver, BC",
    title: "MSI 2025",
    description: `I played volleyball at UBC drop-ins in the summer of 2025. Volleyball is an activity I started at 
    the start of university, and has now become a signficant hobby of mine. I enjoy playing volleyball with my friends, and 
    I think that it is an excellent activity for benefitting my health and well-being.`,
    imageUrls: [
      "/images/volleyball/volleyball_1.jpg",
      "/images/volleyball/volleyball_2.jpg",
    ]
  },
  {
    id: "9",
    category: "Food",
    date: "March 2026",
    location: "",
    title: "Scallop Pasta",
    description: `I went to a restaurant called Wasuta with my friends. One of the best pasta dishes I have had.`,
    imageUrls: [
      "/images/food/food_1.jpg",
    ]
  },
  {
    id: "10",
    category: "Food",
    date: "July 2024",
    location: "",
    title: "Lamb Shank",
    description: `My favourite dish on my cruise vacation to the Carribeans.`,
    imageUrls: [
      "/images/food/food_2.jpg",
    ]
  },
  {
    id: "11",
    category: "Food",
    date: "June 2025",
    location: "",
    title: "Beef Wellington",
    description: `My friend made beef wellington for me when I visited him in Ottawa. This was my first time
    trying beef wellington.`,
    imageUrls: [
      "/images/food/food_3.jpg",
    ]
  },
  {
    id: "12",
    category: "Food",
    date: "October 2025",
    location: "",
    title: "MSI 2025",
    description: `My friends and I made Turkey for thanksgiving.`,
    imageUrls: [
      "/images/food/food_4.jpg",
    ]
  },
  {
    id: "13",
    category: "Food",
    date: "March 2026",
    location: "",
    title: "Marugame Udon",
    description: `My friend and I got food at my favourite udon place in Vancouver.`,
    imageUrls: [
      "/images/food/food_5.jpg",
    ]
  },

];