using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace API.Migrations
{
    /// <inheritdoc />
    public partial class FullSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Orders",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    OrderDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Total = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Orders", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Orders_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "OrderItems",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OrderId = table.Column<int>(type: "int", nullable: false),
                    ProductId = table.Column<int>(type: "int", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    UnitPrice = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OrderItems", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OrderItems_Orders_OrderId",
                        column: x => x.OrderId,
                        principalTable: "Orders",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_OrderItems_Products_ProductId",
                        column: x => x.ProductId,
                        principalTable: "Products",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Category", "Description", "ImageUrl", "Name", "Price", "Stock" },
                values: new object[,]
                {
                    { 1, "baby-care", "Hypoallergenic diapers for sensitive skin", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Diapers+Premium+Pack", "Baby Diapers Premium Pack", 899m, 10 },
                    { 2, "baby-care", "Alcohol-free wipes for gentle cleaning", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Wipes+Sensitive+80s", "Baby Wipes Sensitive 80s", 249m, 10 },
                    { 3, "baby-care", "Moisturizing lotion for delicate skin", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Lotion+Calming", "Baby Lotion Calming", 399m, 10 },
                    { 4, "baby-care", "Gentle shampoo for newborn to toddler", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Shampoo+Tear-Free", "Baby Shampoo Tear-Free", 299m, 10 },
                    { 5, "baby-care", "Natural oils for baby massage", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Oil+Massage+200ml", "Baby Oil Massage 200ml", 349m, 10 },
                    { 6, "baby-care", "Keeps baby dry and comfortable", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Powder+Talc-Free", "Baby Powder Talc-Free", 199m, 10 },
                    { 7, "baby-care", "Fast accurate temperature reading", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Thermometer+Digital", "Baby Thermometer Digital", 449m, 10 },
                    { 8, "baby-care", "Safe suction for stuffy nose", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Nasal+Aspirator", "Baby Nasal Aspirator", 299m, 10 },
                    { 9, "baby-care", "BPA-free soothing teether", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Teether+Silicone", "Baby Teether Silicone", 149m, 10 },
                    { 10, "baby-care", "Anti-colic bottle set", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Feeding+Bottle+250ml", "Baby Feeding Bottle 250ml", 399m, 10 },
                    { 11, "baby-care", "Nursing care cream", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Nipple+Balm", "Baby Nipple Balm", 279m, 10 },
                    { 12, "baby-care", "Essential vitamin for infants", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Baby+Vitamin+D+Drops", "Baby Vitamin D Drops", 449m, 10 },
                    { 13, "pregnancy", "Prenatal essential supplement", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Folic+Acid+5mg+Tablets", "Folic Acid 5mg Tablets", 199m, 10 },
                    { 14, "pregnancy", "Supports mother and baby health", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Iron+Calcium+Combo", "Iron & Calcium Combo", 499m, 10 },
                    { 15, "pregnancy", "Complete prenatal vitamins", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pregnancy+Vitamin+Complex", "Pregnancy Vitamin Complex", 699m, 10 },
                    { 16, "pregnancy", "Nourishing belly cream", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Anti-Stretch+Mark+Cream", "Anti-Stretch Mark Cream", 599m, 10 },
                    { 17, "pregnancy", "Comfortable sleep support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pregnancy+Pillow+C-Shaped", "Pregnancy Pillow C-Shaped", 1299m, 10 },
                    { 18, "pregnancy", "Natural nausea relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Ginger+Candies+Morning+Sickness", "Ginger Candies Morning Sickness", 149m, 10 },
                    { 19, "pregnancy", "DHA for baby brain development", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Omega-3+Fish+Oil+Prenatal", "Omega-3 Fish Oil Prenatal", 599m, 10 },
                    { 20, "pregnancy", "Bone health for mother", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Calcium+Vitamin+D+Tablets", "Calcium + Vitamin D Tablets", 349m, 10 },
                    { 21, "pregnancy", "Early detection strips", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pregnancy+Test+Kit", "Pregnancy Test Kit", 99m, 10 },
                    { 22, "pregnancy", "Digestive wellness", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Prenatal+Probiotics", "Prenatal Probiotics", 549m, 10 },
                    { 23, "pregnancy", "Lactation support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Breastfeeding+Support+Supplement", "Breastfeeding Support Supplement", 449m, 10 },
                    { 24, "pregnancy", "Comfortable maternity wear", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Nursing+Bra+Pack", "Nursing Bra Pack", 799m, 10 },
                    { 25, "physical-health-wellness", "Accurate home BP monitoring", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Digital+Blood+Pressure+Monitor", "Digital Blood Pressure Monitor", 1299m, 10 },
                    { 26, "physical-health-wellness", "Blood sugar testing device", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Glucometer+Kit", "Glucometer Kit", 699m, 10 },
                    { 27, "physical-health-wellness", "Asthma and breathing support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Nebulizer+Portable", "Nebulizer Portable", 1999m, 10 },
                    { 28, "physical-health-wellness", "Muscle pain relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Hot+Cold+Pack+Reusable", "Hot & Cold Pack Reusable", 299m, 10 },
                    { 29, "physical-health-wellness", "Joint stability and pain relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Knee+Support+Brace", "Knee Support Brace", 449m, 10 },
                    { 30, "physical-health-wellness", "Lumbar support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Back+Pain+Relief+Belt", "Back Pain Relief Belt", 599m, 10 },
                    { 31, "physical-health-wellness", "SpO2 and heart rate monitor", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pulse+Oximeter", "Pulse Oximeter", 499m, 10 },
                    { 32, "physical-health-wellness", "Accurate body weight tracking", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Weighing+Scale+Digital", "Weighing Scale Digital", 699m, 10 },
                    { 33, "physical-health-wellness", "Pain relief oil", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Thermal+Massage+Oil", "Thermal Massage Oil", 349m, 10 },
                    { 34, "physical-health-wellness", "Physical therapy at home", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Resistance+Bands+Set", "Resistance Bands Set", 399m, 10 },
                    { 35, "physical-health-wellness", "Spine alignment support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Posture+Corrector", "Posture Corrector", 549m, 10 },
                    { 36, "physical-health-wellness", "Reusable cold therapy", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Ice+Pack+Gel", "Ice Pack Gel", 199m, 10 },
                    { 37, "vitamins", "Immunity booster tablets", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+C+1000mg", "Vitamin C 1000mg", 299m, 10 },
                    { 38, "vitamins", "Bone health supplement", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+D3+60000+IU", "Vitamin D3 60000 IU", 399m, 10 },
                    { 39, "vitamins", "Energy and metabolism support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+B+Complex", "Vitamin B Complex", 349m, 10 },
                    { 40, "vitamins", "Complete daily nutrition", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Multivitamin+Daily", "Multivitamin Daily", 499m, 10 },
                    { 41, "vitamins", "Antioxidant skin health", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+E+Capsules", "Vitamin E Capsules", 279m, 10 },
                    { 42, "vitamins", "Bone and heart health", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+K2+D3", "Vitamin K2 + D3", 549m, 10 },
                    { 43, "vitamins", "Hair and nail strength", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Biotin+10000mcg", "Biotin 10000mcg", 349m, 10 },
                    { 44, "vitamins", "Immunity combo", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Zinc+Vitamin+C", "Zinc + Vitamin C", 299m, 10 },
                    { 45, "vitamins", "Prevents anemia", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Iron+Vitamin+C", "Iron + Vitamin C", 249m, 10 },
                    { 46, "vitamins", "Strong bones", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Calcium+D3+Tablets", "Calcium + D3 Tablets", 399m, 10 },
                    { 47, "vitamins", "Heart and brain health", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Omega-3+Fish+Oil", "Omega-3 Fish Oil", 599m, 10 },
                    { 48, "vitamins", "Eye and skin health", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+A+Capsules", "Vitamin A Capsules", 229m, 10 },
                    { 49, "daily-needs", "99.9% germ protection", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Hand+Sanitizer+500ml", "Hand Sanitizer 500ml", 149m, 10 },
                    { 50, "daily-needs", "3-ply surgical masks", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Face+Masks+Pack+50s", "Face Masks Pack 50s", 249m, 10 },
                    { 51, "daily-needs", "Quick temperature check", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Digital+Thermometer", "Digital Thermometer", 199m, 10 },
                    { 52, "daily-needs", "Wound healing", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Antiseptic+Cream", "Antiseptic Cream", 99m, 10 },
                    { 53, "daily-needs", "Muscle and joint pain", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pain+Relief+Spray", "Pain Relief Spray", 179m, 10 },
                    { 54, "daily-needs", "Better digestion", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Digestive+Enzymes", "Digestive Enzymes", 349m, 10 },
                    { 55, "daily-needs", "Rehydration sachets", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Electrolyte+Powder", "Electrolyte Powder", 299m, 10 },
                    { 56, "daily-needs", "Acidity relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Antacid+Tablets", "Antacid Tablets", 79m, 10 },
                    { 57, "daily-needs", "Dry cough relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Cough+Syrup+100ml", "Cough Syrup 100ml", 149m, 10 },
                    { 58, "daily-needs", "Blocked nose relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Nasal+Drops+15ml", "Nasal Drops 15ml", 89m, 10 },
                    { 59, "daily-needs", "Dry eye relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Eye+Drops+Lubricant", "Eye Drops Lubricant", 199m, 10 },
                    { 60, "daily-needs", "Chapped lip care", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Lip+Balm+SPF", "Lip Balm SPF", 99m, 10 },
                    { 61, "protein-powder", "24g protein per scoop", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Whey+Protein+1kg", "Whey Protein 1kg", 1999m, 10 },
                    { 62, "protein-powder", "Vegan pea protein", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Plant+Protein+500g", "Plant Protein 500g", 1299m, 10 },
                    { 63, "protein-powder", "High calories for bulk", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Mass+Gainer+3kg", "Mass Gainer 3kg", 2499m, 10 },
                    { 64, "protein-powder", "Skin and joint support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Collagen+Protein", "Collagen Protein", 1499m, 10 },
                    { 65, "protein-powder", "Slow release overnight", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Casein+Protein+1kg", "Casein Protein 1kg", 1899m, 10 },
                    { 66, "protein-powder", "On-the-go nutrition", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Protein+Bars+12+Pack", "Protein Bars 12 Pack", 799m, 10 },
                    { 67, "protein-powder", "Muscle recovery", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=BCAA+2:1:1", "BCAA 2:1:1", 899m, 10 },
                    { 68, "protein-powder", "Strength and power", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Creatine+Monohydrate", "Creatine Monohydrate", 599m, 10 },
                    { 69, "protein-powder", "Workout booster", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pre-Workout+Energy", "Pre-Workout Energy", 999m, 10 },
                    { 70, "protein-powder", "Muscle repair", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Post-Workout+Recovery", "Post-Workout Recovery", 799m, 10 },
                    { 71, "protein-powder", "Lean protein source", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Egg+White+Protein", "Egg White Protein", 1399m, 10 },
                    { 72, "protein-powder", "Try before you buy", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Protein+Sample+Pack", "Protein Sample Pack", 299m, 10 },
                    { 73, "old-age", "Arthritis support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Joint+Pain+Relief+Gel", "Joint Pain Relief Gel", 399m, 10 },
                    { 74, "old-age", "Osteoporosis prevention", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Bone+Strength+Calcium", "Bone Strength Calcium", 499m, 10 },
                    { 75, "old-age", "Brain health", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Memory+Support+Supplement", "Memory Support Supplement", 699m, 10 },
                    { 76, "old-age", "Heart wellness", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Blood+Pressure+Support", "Blood Pressure Support", 449m, 10 },
                    { 77, "old-age", "Gentle on stomach", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Digestion+Aid+Senior", "Digestion Aid Senior", 349m, 10 },
                    { 78, "old-age", "Energy and nerves", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Vitamin+B12+Injections", "Vitamin B12 Injections", 299m, 10 },
                    { 79, "old-age", "Mobility support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Walking+Stick+Adjustable", "Walking Stick Adjustable", 599m, 10 },
                    { 80, "old-age", "Reading aid", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Magnifying+Glass+LED", "Magnifying Glass LED", 249m, 10 },
                    { 81, "old-age", "Medication reminder", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Pill+Organizer+Weekly", "Pill Organizer Weekly", 199m, 10 },
                    { 82, "old-age", "Diabetes management", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Blood+Sugar+Monitor", "Blood Sugar Monitor", 799m, 10 },
                    { 83, "old-age", "Arthritis knee support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Knee+Cap+Support", "Knee Cap Support", 449m, 10 },
                    { 84, "old-age", "Heart and joints", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Omega-3+Senior+Formula", "Omega-3 Senior Formula", 649m, 10 },
                    { 85, "first-aid", "Complete home kit", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=First+Aid+Kit+Family", "First Aid Kit Family", 599m, 10 },
                    { 86, "first-aid", "Elastic bandages", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Bandage+Roll+Assorted", "Bandage Roll Assorted", 149m, 10 },
                    { 87, "first-aid", "Wound cleaning", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Antiseptic+Solution", "Antiseptic Solution", 99m, 10 },
                    { 88, "first-aid", "Cooling burn relief", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Burn+Gel", "Burn Gel", 199m, 10 },
                    { 89, "first-aid", "Wound dressing", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Gauze+Pads+Sterile", "Gauze Pads Sterile", 129m, 10 },
                    { 90, "first-aid", "Assorted sizes", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Adhesive+Bandages+100s", "Adhesive Bandages 100s", 149m, 10 },
                    { 91, "first-aid", "Emergency bleed control", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Tourniquet+Medical", "Tourniquet Medical", 299m, 10 },
                    { 92, "first-aid", "Single use ice pack", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Instant+Cold+Pack", "Instant Cold Pack", 79m, 10 },
                    { 93, "first-aid", "First aid tools", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Scissors+Tweezers+Set", "Scissors & Tweezers Set", 199m, 10 },
                    { 94, "first-aid", "Rescue breathing aid", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=CPR+Face+Shield", "CPR Face Shield", 149m, 10 },
                    { 95, "first-aid", "Finger injury support", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Splint+Finger", "Splint Finger", 99m, 10 },
                    { 96, "first-aid", "Thermal foil blanket", "https://placehold.co/300x300/e8f4f8/1a1a2e?text=Emergency+Blanket", "Emergency Blanket", 199m, 10 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_OrderItems_OrderId",
                table: "OrderItems",
                column: "OrderId");

            migrationBuilder.CreateIndex(
                name: "IX_OrderItems_ProductId",
                table: "OrderItems",
                column: "ProductId");

            migrationBuilder.CreateIndex(
                name: "IX_Orders_UserId",
                table: "Orders",
                column: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "OrderItems");

            migrationBuilder.DropTable(
                name: "Orders");

            migrationBuilder.DropTable(
                name: "Products");
        }
    }
}
