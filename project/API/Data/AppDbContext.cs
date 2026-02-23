using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Relationships
            modelBuilder.Entity<Order>()
                .HasOne(o => o.User)
                .WithMany()
                .HasForeignKey(o => o.UserId);

            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Order)
                .WithMany(o => o.Items)
                .HasForeignKey(oi => oi.OrderId);

            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Product)
                .WithMany()
                .HasForeignKey(oi => oi.ProductId);

            // Decimal precision
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<Order>()
                .Property(o => o.Total)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<OrderItem>()
                .Property(oi => oi.UnitPrice)
                .HasColumnType("decimal(18,2)");

            // Seed Products (96 medicines, stock=10 each)
            var imgBase = "https://placehold.co/300x300/e8f4f8/1a1a2e?text=";

            modelBuilder.Entity<Product>().HasData(
                // Baby Care (12)
                new Product { Id = 1,  Name = "Baby Diapers Premium Pack",  Price = 899,  Description = "Hypoallergenic diapers for sensitive skin",      ImageUrl = imgBase + "Baby+Diapers+Premium+Pack",  Category = "baby-care", Stock = 10 },
                new Product { Id = 2,  Name = "Baby Wipes Sensitive 80s",   Price = 249,  Description = "Alcohol-free wipes for gentle cleaning",        ImageUrl = imgBase + "Baby+Wipes+Sensitive+80s",   Category = "baby-care", Stock = 10 },
                new Product { Id = 3,  Name = "Baby Lotion Calming",        Price = 399,  Description = "Moisturizing lotion for delicate skin",         ImageUrl = imgBase + "Baby+Lotion+Calming",        Category = "baby-care", Stock = 10 },
                new Product { Id = 4,  Name = "Baby Shampoo Tear-Free",     Price = 299,  Description = "Gentle shampoo for newborn to toddler",        ImageUrl = imgBase + "Baby+Shampoo+Tear-Free",     Category = "baby-care", Stock = 10 },
                new Product { Id = 5,  Name = "Baby Oil Massage 200ml",     Price = 349,  Description = "Natural oils for baby massage",                ImageUrl = imgBase + "Baby+Oil+Massage+200ml",     Category = "baby-care", Stock = 10 },
                new Product { Id = 6,  Name = "Baby Powder Talc-Free",      Price = 199,  Description = "Keeps baby dry and comfortable",               ImageUrl = imgBase + "Baby+Powder+Talc-Free",      Category = "baby-care", Stock = 10 },
                new Product { Id = 7,  Name = "Baby Thermometer Digital",   Price = 449,  Description = "Fast accurate temperature reading",            ImageUrl = imgBase + "Baby+Thermometer+Digital",   Category = "baby-care", Stock = 10 },
                new Product { Id = 8,  Name = "Baby Nasal Aspirator",       Price = 299,  Description = "Safe suction for stuffy nose",                 ImageUrl = imgBase + "Baby+Nasal+Aspirator",       Category = "baby-care", Stock = 10 },
                new Product { Id = 9,  Name = "Baby Teether Silicone",      Price = 149,  Description = "BPA-free soothing teether",                    ImageUrl = imgBase + "Baby+Teether+Silicone",      Category = "baby-care", Stock = 10 },
                new Product { Id = 10, Name = "Baby Feeding Bottle 250ml",  Price = 399,  Description = "Anti-colic bottle set",                       ImageUrl = imgBase + "Baby+Feeding+Bottle+250ml",  Category = "baby-care", Stock = 10 },
                new Product { Id = 11, Name = "Baby Nipple Balm",           Price = 279,  Description = "Nursing care cream",                          ImageUrl = imgBase + "Baby+Nipple+Balm",           Category = "baby-care", Stock = 10 },
                new Product { Id = 12, Name = "Baby Vitamin D Drops",       Price = 449,  Description = "Essential vitamin for infants",                ImageUrl = imgBase + "Baby+Vitamin+D+Drops",       Category = "baby-care", Stock = 10 },

                // Pregnancy (12)
                new Product { Id = 13, Name = "Folic Acid 5mg Tablets",           Price = 199,  Description = "Prenatal essential supplement",          ImageUrl = imgBase + "Folic+Acid+5mg+Tablets",           Category = "pregnancy", Stock = 10 },
                new Product { Id = 14, Name = "Iron & Calcium Combo",             Price = 499,  Description = "Supports mother and baby health",        ImageUrl = imgBase + "Iron+Calcium+Combo",               Category = "pregnancy", Stock = 10 },
                new Product { Id = 15, Name = "Pregnancy Vitamin Complex",        Price = 699,  Description = "Complete prenatal vitamins",             ImageUrl = imgBase + "Pregnancy+Vitamin+Complex",        Category = "pregnancy", Stock = 10 },
                new Product { Id = 16, Name = "Anti-Stretch Mark Cream",          Price = 599,  Description = "Nourishing belly cream",                ImageUrl = imgBase + "Anti-Stretch+Mark+Cream",          Category = "pregnancy", Stock = 10 },
                new Product { Id = 17, Name = "Pregnancy Pillow C-Shaped",        Price = 1299, Description = "Comfortable sleep support",             ImageUrl = imgBase + "Pregnancy+Pillow+C-Shaped",        Category = "pregnancy", Stock = 10 },
                new Product { Id = 18, Name = "Ginger Candies Morning Sickness",  Price = 149,  Description = "Natural nausea relief",                 ImageUrl = imgBase + "Ginger+Candies+Morning+Sickness",  Category = "pregnancy", Stock = 10 },
                new Product { Id = 19, Name = "Omega-3 Fish Oil Prenatal",        Price = 599,  Description = "DHA for baby brain development",        ImageUrl = imgBase + "Omega-3+Fish+Oil+Prenatal",        Category = "pregnancy", Stock = 10 },
                new Product { Id = 20, Name = "Calcium + Vitamin D Tablets",      Price = 349,  Description = "Bone health for mother",                ImageUrl = imgBase + "Calcium+Vitamin+D+Tablets",        Category = "pregnancy", Stock = 10 },
                new Product { Id = 21, Name = "Pregnancy Test Kit",               Price = 99,   Description = "Early detection strips",                ImageUrl = imgBase + "Pregnancy+Test+Kit",               Category = "pregnancy", Stock = 10 },
                new Product { Id = 22, Name = "Prenatal Probiotics",              Price = 549,  Description = "Digestive wellness",                    ImageUrl = imgBase + "Prenatal+Probiotics",              Category = "pregnancy", Stock = 10 },
                new Product { Id = 23, Name = "Breastfeeding Support Supplement", Price = 449,  Description = "Lactation support",                     ImageUrl = imgBase + "Breastfeeding+Support+Supplement", Category = "pregnancy", Stock = 10 },
                new Product { Id = 24, Name = "Nursing Bra Pack",                 Price = 799,  Description = "Comfortable maternity wear",            ImageUrl = imgBase + "Nursing+Bra+Pack",                 Category = "pregnancy", Stock = 10 },

                // Physical Health & Wellness (12)
                new Product { Id = 25, Name = "Digital Blood Pressure Monitor", Price = 1299, Description = "Accurate home BP monitoring",       ImageUrl = imgBase + "Digital+Blood+Pressure+Monitor", Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 26, Name = "Glucometer Kit",                 Price = 699,  Description = "Blood sugar testing device",        ImageUrl = imgBase + "Glucometer+Kit",                 Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 27, Name = "Nebulizer Portable",             Price = 1999, Description = "Asthma and breathing support",      ImageUrl = imgBase + "Nebulizer+Portable",             Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 28, Name = "Hot & Cold Pack Reusable",       Price = 299,  Description = "Muscle pain relief",               ImageUrl = imgBase + "Hot+Cold+Pack+Reusable",         Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 29, Name = "Knee Support Brace",             Price = 449,  Description = "Joint stability and pain relief",  ImageUrl = imgBase + "Knee+Support+Brace",             Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 30, Name = "Back Pain Relief Belt",          Price = 599,  Description = "Lumbar support",                   ImageUrl = imgBase + "Back+Pain+Relief+Belt",          Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 31, Name = "Pulse Oximeter",                 Price = 499,  Description = "SpO2 and heart rate monitor",       ImageUrl = imgBase + "Pulse+Oximeter",                 Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 32, Name = "Weighing Scale Digital",         Price = 699,  Description = "Accurate body weight tracking",    ImageUrl = imgBase + "Weighing+Scale+Digital",         Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 33, Name = "Thermal Massage Oil",            Price = 349,  Description = "Pain relief oil",                  ImageUrl = imgBase + "Thermal+Massage+Oil",            Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 34, Name = "Resistance Bands Set",           Price = 399,  Description = "Physical therapy at home",         ImageUrl = imgBase + "Resistance+Bands+Set",           Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 35, Name = "Posture Corrector",              Price = 549,  Description = "Spine alignment support",          ImageUrl = imgBase + "Posture+Corrector",              Category = "physical-health-wellness", Stock = 10 },
                new Product { Id = 36, Name = "Ice Pack Gel",                   Price = 199,  Description = "Reusable cold therapy",            ImageUrl = imgBase + "Ice+Pack+Gel",                   Category = "physical-health-wellness", Stock = 10 },

                // Vitamins (12)
                new Product { Id = 37, Name = "Vitamin C 1000mg",     Price = 299, Description = "Immunity booster tablets",     ImageUrl = imgBase + "Vitamin+C+1000mg",     Category = "vitamins", Stock = 10 },
                new Product { Id = 38, Name = "Vitamin D3 60000 IU",  Price = 399, Description = "Bone health supplement",       ImageUrl = imgBase + "Vitamin+D3+60000+IU",  Category = "vitamins", Stock = 10 },
                new Product { Id = 39, Name = "Vitamin B Complex",    Price = 349, Description = "Energy and metabolism support", ImageUrl = imgBase + "Vitamin+B+Complex",    Category = "vitamins", Stock = 10 },
                new Product { Id = 40, Name = "Multivitamin Daily",   Price = 499, Description = "Complete daily nutrition",     ImageUrl = imgBase + "Multivitamin+Daily",   Category = "vitamins", Stock = 10 },
                new Product { Id = 41, Name = "Vitamin E Capsules",   Price = 279, Description = "Antioxidant skin health",      ImageUrl = imgBase + "Vitamin+E+Capsules",   Category = "vitamins", Stock = 10 },
                new Product { Id = 42, Name = "Vitamin K2 + D3",      Price = 549, Description = "Bone and heart health",        ImageUrl = imgBase + "Vitamin+K2+D3",        Category = "vitamins", Stock = 10 },
                new Product { Id = 43, Name = "Biotin 10000mcg",      Price = 349, Description = "Hair and nail strength",       ImageUrl = imgBase + "Biotin+10000mcg",      Category = "vitamins", Stock = 10 },
                new Product { Id = 44, Name = "Zinc + Vitamin C",     Price = 299, Description = "Immunity combo",               ImageUrl = imgBase + "Zinc+Vitamin+C",       Category = "vitamins", Stock = 10 },
                new Product { Id = 45, Name = "Iron + Vitamin C",     Price = 249, Description = "Prevents anemia",              ImageUrl = imgBase + "Iron+Vitamin+C",       Category = "vitamins", Stock = 10 },
                new Product { Id = 46, Name = "Calcium + D3 Tablets", Price = 399, Description = "Strong bones",                 ImageUrl = imgBase + "Calcium+D3+Tablets",   Category = "vitamins", Stock = 10 },
                new Product { Id = 47, Name = "Omega-3 Fish Oil",     Price = 599, Description = "Heart and brain health",       ImageUrl = imgBase + "Omega-3+Fish+Oil",     Category = "vitamins", Stock = 10 },
                new Product { Id = 48, Name = "Vitamin A Capsules",   Price = 229, Description = "Eye and skin health",          ImageUrl = imgBase + "Vitamin+A+Capsules",   Category = "vitamins", Stock = 10 },

                // Daily Needs (12)
                new Product { Id = 49, Name = "Hand Sanitizer 500ml",  Price = 149, Description = "99.9% germ protection",  ImageUrl = imgBase + "Hand+Sanitizer+500ml",  Category = "daily-needs", Stock = 10 },
                new Product { Id = 50, Name = "Face Masks Pack 50s",   Price = 249, Description = "3-ply surgical masks",    ImageUrl = imgBase + "Face+Masks+Pack+50s",   Category = "daily-needs", Stock = 10 },
                new Product { Id = 51, Name = "Digital Thermometer",   Price = 199, Description = "Quick temperature check",  ImageUrl = imgBase + "Digital+Thermometer",   Category = "daily-needs", Stock = 10 },
                new Product { Id = 52, Name = "Antiseptic Cream",      Price = 99,  Description = "Wound healing",           ImageUrl = imgBase + "Antiseptic+Cream",      Category = "daily-needs", Stock = 10 },
                new Product { Id = 53, Name = "Pain Relief Spray",     Price = 179, Description = "Muscle and joint pain",   ImageUrl = imgBase + "Pain+Relief+Spray",     Category = "daily-needs", Stock = 10 },
                new Product { Id = 54, Name = "Digestive Enzymes",     Price = 349, Description = "Better digestion",        ImageUrl = imgBase + "Digestive+Enzymes",     Category = "daily-needs", Stock = 10 },
                new Product { Id = 55, Name = "Electrolyte Powder",    Price = 299, Description = "Rehydration sachets",     ImageUrl = imgBase + "Electrolyte+Powder",    Category = "daily-needs", Stock = 10 },
                new Product { Id = 56, Name = "Antacid Tablets",       Price = 79,  Description = "Acidity relief",          ImageUrl = imgBase + "Antacid+Tablets",       Category = "daily-needs", Stock = 10 },
                new Product { Id = 57, Name = "Cough Syrup 100ml",     Price = 149, Description = "Dry cough relief",        ImageUrl = imgBase + "Cough+Syrup+100ml",     Category = "daily-needs", Stock = 10 },
                new Product { Id = 58, Name = "Nasal Drops 15ml",      Price = 89,  Description = "Blocked nose relief",     ImageUrl = imgBase + "Nasal+Drops+15ml",      Category = "daily-needs", Stock = 10 },
                new Product { Id = 59, Name = "Eye Drops Lubricant",   Price = 199, Description = "Dry eye relief",          ImageUrl = imgBase + "Eye+Drops+Lubricant",   Category = "daily-needs", Stock = 10 },
                new Product { Id = 60, Name = "Lip Balm SPF",          Price = 99,  Description = "Chapped lip care",        ImageUrl = imgBase + "Lip+Balm+SPF",          Category = "daily-needs", Stock = 10 },

                // Protein Powder (12)
                new Product { Id = 61, Name = "Whey Protein 1kg",       Price = 1999, Description = "24g protein per scoop",    ImageUrl = imgBase + "Whey+Protein+1kg",       Category = "protein-powder", Stock = 10 },
                new Product { Id = 62, Name = "Plant Protein 500g",     Price = 1299, Description = "Vegan pea protein",        ImageUrl = imgBase + "Plant+Protein+500g",     Category = "protein-powder", Stock = 10 },
                new Product { Id = 63, Name = "Mass Gainer 3kg",        Price = 2499, Description = "High calories for bulk",   ImageUrl = imgBase + "Mass+Gainer+3kg",        Category = "protein-powder", Stock = 10 },
                new Product { Id = 64, Name = "Collagen Protein",       Price = 1499, Description = "Skin and joint support",   ImageUrl = imgBase + "Collagen+Protein",       Category = "protein-powder", Stock = 10 },
                new Product { Id = 65, Name = "Casein Protein 1kg",     Price = 1899, Description = "Slow release overnight",   ImageUrl = imgBase + "Casein+Protein+1kg",     Category = "protein-powder", Stock = 10 },
                new Product { Id = 66, Name = "Protein Bars 12 Pack",   Price = 799,  Description = "On-the-go nutrition",      ImageUrl = imgBase + "Protein+Bars+12+Pack",   Category = "protein-powder", Stock = 10 },
                new Product { Id = 67, Name = "BCAA 2:1:1",             Price = 899,  Description = "Muscle recovery",          ImageUrl = imgBase + "BCAA+2:1:1",             Category = "protein-powder", Stock = 10 },
                new Product { Id = 68, Name = "Creatine Monohydrate",   Price = 599,  Description = "Strength and power",       ImageUrl = imgBase + "Creatine+Monohydrate",   Category = "protein-powder", Stock = 10 },
                new Product { Id = 69, Name = "Pre-Workout Energy",     Price = 999,  Description = "Workout booster",          ImageUrl = imgBase + "Pre-Workout+Energy",     Category = "protein-powder", Stock = 10 },
                new Product { Id = 70, Name = "Post-Workout Recovery",  Price = 799,  Description = "Muscle repair",            ImageUrl = imgBase + "Post-Workout+Recovery",  Category = "protein-powder", Stock = 10 },
                new Product { Id = 71, Name = "Egg White Protein",      Price = 1399, Description = "Lean protein source",      ImageUrl = imgBase + "Egg+White+Protein",      Category = "protein-powder", Stock = 10 },
                new Product { Id = 72, Name = "Protein Sample Pack",    Price = 299,  Description = "Try before you buy",       ImageUrl = imgBase + "Protein+Sample+Pack",    Category = "protein-powder", Stock = 10 },

                // Old Age 60+ (12)
                new Product { Id = 73, Name = "Joint Pain Relief Gel",       Price = 399, Description = "Arthritis support",         ImageUrl = imgBase + "Joint+Pain+Relief+Gel",       Category = "old-age", Stock = 10 },
                new Product { Id = 74, Name = "Bone Strength Calcium",       Price = 499, Description = "Osteoporosis prevention",   ImageUrl = imgBase + "Bone+Strength+Calcium",       Category = "old-age", Stock = 10 },
                new Product { Id = 75, Name = "Memory Support Supplement",   Price = 699, Description = "Brain health",              ImageUrl = imgBase + "Memory+Support+Supplement",   Category = "old-age", Stock = 10 },
                new Product { Id = 76, Name = "Blood Pressure Support",      Price = 449, Description = "Heart wellness",            ImageUrl = imgBase + "Blood+Pressure+Support",      Category = "old-age", Stock = 10 },
                new Product { Id = 77, Name = "Digestion Aid Senior",        Price = 349, Description = "Gentle on stomach",         ImageUrl = imgBase + "Digestion+Aid+Senior",        Category = "old-age", Stock = 10 },
                new Product { Id = 78, Name = "Vitamin B12 Injections",      Price = 299, Description = "Energy and nerves",         ImageUrl = imgBase + "Vitamin+B12+Injections",      Category = "old-age", Stock = 10 },
                new Product { Id = 79, Name = "Walking Stick Adjustable",    Price = 599, Description = "Mobility support",          ImageUrl = imgBase + "Walking+Stick+Adjustable",    Category = "old-age", Stock = 10 },
                new Product { Id = 80, Name = "Magnifying Glass LED",        Price = 249, Description = "Reading aid",               ImageUrl = imgBase + "Magnifying+Glass+LED",        Category = "old-age", Stock = 10 },
                new Product { Id = 81, Name = "Pill Organizer Weekly",       Price = 199, Description = "Medication reminder",       ImageUrl = imgBase + "Pill+Organizer+Weekly",       Category = "old-age", Stock = 10 },
                new Product { Id = 82, Name = "Blood Sugar Monitor",         Price = 799, Description = "Diabetes management",       ImageUrl = imgBase + "Blood+Sugar+Monitor",         Category = "old-age", Stock = 10 },
                new Product { Id = 83, Name = "Knee Cap Support",            Price = 449, Description = "Arthritis knee support",    ImageUrl = imgBase + "Knee+Cap+Support",            Category = "old-age", Stock = 10 },
                new Product { Id = 84, Name = "Omega-3 Senior Formula",      Price = 649, Description = "Heart and joints",          ImageUrl = imgBase + "Omega-3+Senior+Formula",      Category = "old-age", Stock = 10 },

                // First Aid (12)
                new Product { Id = 85, Name = "First Aid Kit Family",      Price = 599, Description = "Complete home kit",           ImageUrl = imgBase + "First+Aid+Kit+Family",      Category = "first-aid", Stock = 10 },
                new Product { Id = 86, Name = "Bandage Roll Assorted",     Price = 149, Description = "Elastic bandages",            ImageUrl = imgBase + "Bandage+Roll+Assorted",     Category = "first-aid", Stock = 10 },
                new Product { Id = 87, Name = "Antiseptic Solution",       Price = 99,  Description = "Wound cleaning",              ImageUrl = imgBase + "Antiseptic+Solution",       Category = "first-aid", Stock = 10 },
                new Product { Id = 88, Name = "Burn Gel",                  Price = 199, Description = "Cooling burn relief",         ImageUrl = imgBase + "Burn+Gel",                  Category = "first-aid", Stock = 10 },
                new Product { Id = 89, Name = "Gauze Pads Sterile",        Price = 129, Description = "Wound dressing",              ImageUrl = imgBase + "Gauze+Pads+Sterile",        Category = "first-aid", Stock = 10 },
                new Product { Id = 90, Name = "Adhesive Bandages 100s",    Price = 149, Description = "Assorted sizes",              ImageUrl = imgBase + "Adhesive+Bandages+100s",    Category = "first-aid", Stock = 10 },
                new Product { Id = 91, Name = "Tourniquet Medical",        Price = 299, Description = "Emergency bleed control",     ImageUrl = imgBase + "Tourniquet+Medical",        Category = "first-aid", Stock = 10 },
                new Product { Id = 92, Name = "Instant Cold Pack",         Price = 79,  Description = "Single use ice pack",         ImageUrl = imgBase + "Instant+Cold+Pack",         Category = "first-aid", Stock = 10 },
                new Product { Id = 93, Name = "Scissors & Tweezers Set",   Price = 199, Description = "First aid tools",             ImageUrl = imgBase + "Scissors+Tweezers+Set",     Category = "first-aid", Stock = 10 },
                new Product { Id = 94, Name = "CPR Face Shield",           Price = 149, Description = "Rescue breathing aid",        ImageUrl = imgBase + "CPR+Face+Shield",           Category = "first-aid", Stock = 10 },
                new Product { Id = 95, Name = "Splint Finger",             Price = 99,  Description = "Finger injury support",       ImageUrl = imgBase + "Splint+Finger",             Category = "first-aid", Stock = 10 },
                new Product { Id = 96, Name = "Emergency Blanket",         Price = 199, Description = "Thermal foil blanket",        ImageUrl = imgBase + "Emergency+Blanket",         Category = "first-aid", Stock = 10 }
            );
        }
    }
}
