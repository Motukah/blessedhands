const products = [
  {
    id: 1,
    title: "Blue Chiffon Summer Dress",
    price: "KES2000",
    description: "A breezy  chiffon dress with a flattering silhouette and lightweight feel. Ideal for sunny days, casual outings, or a relaxed weekend look.",
    colors: [
      {
        name: "Green",
        mainImage: "images/dress1.jpeg",
        thumbnails: [
          "images/dress2.jpeg",
          "images/dress3.png",
          "images/dress4.png"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
     
    ]
  },
  {
    id: 2,
    title: "Knitted Turtleneck Bodycon Dress",
    price: "KES2500",
    description: "A soft, slim-fit knitted dress with a cozy turtleneck design. Perfect for cool weather, offering warmth and an effortlessly chic silhouette.",
    colors: [
      {
        name: "Blue",
        mainImage: "images/bb1.png",
        thumbnails: ["images/bb2.png", "images/bb3.png", "images/bb5.png"],
        sizes: ["M", "L", "XL"]
      },
      {
        name: "Yellow",
        mainImage: "images/product1_yellow_1.jpg",
        thumbnails: [
          "images/product1_yellow_2.jpg",
          "images/product1_yellow_3.jpg",
          "images/product1_yellow_4.jpg"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 3,
    title: "Striped Cotton Shirt Dress",
    price: "KES1800",
    description: "A relaxed-fit shirt dress with bold stripes and a belt waist. Made from soft cotton for everyday comfort and timeless style.",
    colors: [
      {
        name: "Grey",
        mainImage: "images/b1.png",
        thumbnails: ["images/b2.png", "images/b3.png", "images/b4.png"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 4,
    title: "Elegant Mini Short",
    price: "KES800",
    description: "A classy long-sleeve midi dress with a flowing hemline. Designed to flatter your figure while keeping you comfortable all day.",
    colors: [
      {
        name: "Green",
        mainImage: "images/s1.png",
        thumbnails: ["images/s2.png", "images/s3.png", "images/s4.png"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 5,
    title: "Denim Button-Down Mini Dress",
    price: "KES1500",
    description: "A western-inspired denim dress featuring button details and a flattering fit. Versatile enough for casual days or stylish outings.",
    colors: [
      {
        name: "Black",
        mainImage: "images/r1.png",
        thumbnails: ["images/r2.png", "images/r3.png", "images/r4.png"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 6,
    title: "Graphic Print Oversized Tee Dress",
    price: "KES3000",
    description: "A fun and casual tee dress featuring bold graphic prints. Pair it with sneakers for an effortless streetwear-inspired look.",
    colors: [
      {
        name: "Brown",
        mainImage: "images/y1.png",
        thumbnails: [
          "images/y2.png",
          "images/y3.png",
          "images/y4.png",
          "images/y5.png"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 7,
    title: "Short Sleeve Polo Dress",
    price: "KES2000",
    description: "A chic polo-inspired dress with short sleeves and a tailored fit. A perfect blend of sporty and feminine style.",
    colors: [
      {
        name: "Blue",
        mainImage: "images/f1.png",
        thumbnails: ["images/f2.png", "images/f3.png", "images/f4.png"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 8,
    title: "Tropical Leaf Print Maxi Dress",
    price: "KES1200",
    description: "A vibrant tropical maxi dress with leaf patterns and a flowing design — ideal for vacations, brunches, or summer evenings.",
    colors: [
      {
        name: "Green",
        mainImage: "images/w1.png",
        thumbnails: [
          "images/w2.png",
          "images/w3.png",
          "images/w4.png",
          "images/w5.png"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 9,
    title: "Boho Leaf Print Midi Dress",
    price: "KES1500",
    description: "A bohemian-style midi dress with soft fabric and leaf prints. Perfect for outdoor gatherings or casual weekends.",
    colors: [
      {
        name: "Green",
        mainImage: "images/q1.png",
        thumbnails: [
          "images/q2.png",
          "images/q3.png",
          "images/q4.png",
          "images/q5.png"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 10,
    title: "Satin Wrap Party Dress",
    price: "KES1300",
    description: "A luxurious satin wrap dress that exudes elegance. Designed for evening events, dates, or any occasion that calls for a touch of glamour.",
    colors: [
      {
        name: "Green",
        mainImage: "images/a1.png",
        thumbnails: [
          "images/a2.png",
          "images/a3.png",
          "images/a4.png",
          "images/a5.png"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 11,
    title: "Casual Ribbed Knit Dress",
    price: "KES1400",
    description: "A fitted ribbed knit dress that offers both comfort and charm. Simple yet elegant — perfect for daily wear or a relaxed evening out.",
    colors: [
      {
        name: "Green",
        mainImage: "images/z1.png",
        thumbnails: ["images/z2.png", "images/z3.png"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  },
  {
    id: 12,
    title: "Off-Shoulder Ruffle Dress",
    price: "KES2000",
    description: "A playful off-shoulder ruffle dress that radiates femininity. Great for beach days, brunch dates, or summer celebrations.",
    colors: [
      {
        name: "Green",
        mainImage: "images/p1.png",
        thumbnails: ["images/p2.png", "images/p3.png", "images/p5.png"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      }
    ]
  }
];
