import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class InitialSchema1678886400000 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: "user",
            columns: [
                {
                    name: "id",
                    type: "uuid",
                    isPrimary: true,
                    isGenerated: true,
                    generator: "uuid",
                },
                {
                    name: "name",
                    type: "varchar",
                },
                {
                    name: "role",
                    type: "varchar",
                },
                {
                    name: "specialization",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "contactPhoneNumber",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "availability",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "workHistory",
                    type: "jsonb",
                    isNullable: true,
                },
                {
                    name: "profilePictureUrl",
                    type: "varchar",
                    isNullable: true,
                },
            ]
        }), true);

 await queryRunner.createTable(new Table({
 name: "project",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "name",
 type: "varchar",
 },
 {
 name: "address",
 type: "varchar",
 },
 {
 name: "currentStageId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "startDate",
 type: "timestamp",
 },
 {
 name: "estimatedCompletionDate",
 type: "timestamp",
 },
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "expense",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "budgetItemId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "description",
 type: "text",
 },
 {
 name: "amount",
 type: "decimal",
 },
 {
 name: "date",
 type: "date",
 },
 {
 name: "supplierName",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "invoiceNumber",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "receiptUrl",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "category",
 type: "varchar",
 },
 {
 name: "paidByUserId",
 type: "uuid",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["budgetItemId"],
 referencedColumnNames: ["id"],
 referencedTableName: "budget_item",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["paidByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "project_report",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "generatedByUserId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "reportType",
 type: "varchar",
 },
 {
 name: "generatedAt",
 type: "timestamp",
 default: "NOW()",
 },
 {
 name: "title",
 type: "varchar",
 },
 {
 name: "content",
 type: "text",
 },
 {
 name: "coveredPeriodStart",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "coveredPeriodEnd",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "relatedStageId",
 type: "uuid",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["generatedByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["relatedStageId"],
 referencedColumnNames: ["id"],
 referencedTableName: "stage",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
            name: "attendance_record",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "userId",
 type: "uuid",
 },
 {
 name: "date",
 type: "date",
 },
 {
 name: "checkInTime",
 type: "time",
 isNullable: true,
 },
 {
 name: "checkOutTime",
 type: "time",
 isNullable: true,
 },
 {
 name: "notes",
 type: "text",
 isNullable: true,
 },
 {
 name: "hoursWorked",
 type: "decimal",
 precision: 5,
 scale: 2,
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["userId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "CASCADE",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "chat_message",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "threadId",
 type: "uuid",
 },
 {
 name: "senderId",
 type: "uuid",
 },
 {
 name: "senderName",
 type: "varchar",
 },
 {
 name: "text",
 type: "text",
 },
 {
 name: "timestamp",
 type: "timestamp",
 default: "NOW()",
 },
 {
 name: "isRead",
 type: "boolean",
 default: false,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["threadId"],
 referencedColumnNames: ["id"],
 referencedTableName: "chat_thread", // Note: This assumes chat_thread is created before chat_message
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["senderId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "task",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "title",
 type: "varchar",
 },
 {
 name: "description",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "assignedToUserId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "createdByUserId",
 type: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "stageId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "plannedStartDate",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "dueDate",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "durationDays",
 type: "integer",
 isNullable: true,
 },
 {
 name: "status",
 type: "varchar",
 },
 {
 name: "priority",
 type: "varchar",
 },
 {
 name: "dependencies",
 type: "jsonb",
 isNullable: true,
 },
 {
 name: "createdAt",
 type: "timestamp",
 default: "NOW()",
 },
 {
 name: "updatedAt",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "actualStartDate",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "actualEndDate",
 type: "timestamp",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["assignedToUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 }),
 new TableForeignKey({
 columnNames: ["createdByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["projectId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["stageId"],
 referencedColumnNames: ["id"],
 referencedTableName: "stage",
 onDelete: "SET NULL",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
            name: "chat_thread",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "name",
 type: "varchar",
 isNullable: true, // Allow null for direct messages
 },
 {
 name: "lastMessageAt",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "isGroupChat",
 type: "boolean",
 },
 {
 name: "projectInvolved",
 type: "uuid",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectInvolved"],
 // Ensure referencedTableName is correct if using a different name for Project entity table
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "SET NULL",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "budget_item",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "name",
 type: "varchar",
 },
 {
 name: "description",
 type: "text",
 isNullable: true,
 },
 {
 name: "category",
 type: "varchar",
 },
 {
 name: "budgetedAmount",
 type: "decimal",
 },
 {
 name: "contractorOrSupplierId",
 type: "uuid",
 isNullable: true, // Assuming it can be null if not assigned to a specific contractor/supplier
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 // Ensure referencedTableName is correct if using a different name for Project entity table
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 // Optional ForeignKey if contractorOrSupplierId references the user table
 new TableForeignKey({
                    columnNames: ["contractorOrSupplierId"],
                    referencedColumnNames: ["id"],
                    referencedTableName: "user",
                    onDelete: "SET NULL",
                    isNullable: true,
                }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "project_document",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "name",
 type: "varchar",
 },
 {
 name: "description",
 type: "text",
 isNullable: true,
 },
 {
 name: "uploadedByUserId",
 type: "uuid",
 },
 {
 name: "uploadDate",
 type: "timestamp",
 default: "NOW()",
 },
 {
 name: "fileUrl",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "fileName",
 type: "varchar",
 },
 {
 name: "fileSize",
 type: "integer",
 isNullable: true,
 },
 {
 name: "category",
 type: "varchar",
 },
 {
 name: "status",
 type: "varchar",
 },
 {
 name: "version",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "projectId",
 type: "uuid",
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["uploadedByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL", // Or CASCADE, depending on desired behavior
 }),
 new TableForeignKey({
 columnNames: ["projectId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "site_media",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "uploadedByUserId",
 type: "uuid",
 },
 {
 name: "uploadDate",
 type: "timestamp",
 default: "NOW()",
 },
 {
 name: "fileUrl",
 type: "varchar",
 },
 {
 name: "fileName",
 type: "varchar",
 },
 {
 name: "fileType",
 type: "varchar",
 },
 {
 name: "mimeType",
 type: "varchar",
 },
 {
 name: "caption",
 type: "text",
 isNullable: true,
 },
 {
 name: "locationDescription",
 type: "text",
 isNullable: true,
 },
 {
 name: "timestamp",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "relatedTaskId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "relatedIssueId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "relatedChecklistItemId",
 type: "uuid",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 // Ensure referencedTableName is correct if using a different name for Project entity table
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["uploadedByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 }),
 new TableForeignKey({
 columnNames: ["relatedTaskId"],
 referencedColumnNames: ["id"],
 referencedTableName: "task",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["relatedIssueId"],
 referencedColumnNames: ["id"],
 referencedTableName: "issue", // Note: Assumes issue table is created before site_media
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["relatedChecklistItemId"],
 referencedColumnNames: ["id"],
 referencedTableName: "compliance_checklist_item", // Note: Assumes compliance_checklist_item table is created before site_media
 onDelete: "SET NULL",
 isNullable: true,
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "stage",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "name",
 type: "varchar",
 },
 {
 name: "description",
 type: "varchar",
 },
 {
 name: "plannedStartDate",
 type: "timestamp",
 },
 {
 name: "plannedEndDate",
 type: "timestamp",
 },
 {
 name: "actualStartDate",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "actualEndDate",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "status",
 type: "varchar",
 },
 {
 name: "delayReason",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "complianceStatus",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "complianceSummary",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "projectId",
 type: "uuid",
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 // Ensure referencedTableName is correct if using a different name for Project entity table
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "issue",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "title",
 type: "varchar",
 },
 {
 name: "description",
 type: "text",
 },
 {
 name: "reportedByUserId",
 type: "uuid",
 },
 {
 name: "reportedAt",
 type: "timestamp",
 default: "NOW()",
 },
 {
 name: "updatedAt",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "assignedToUserId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "status",
 type: "varchar",
 },
 {
 name: "priority",
 type: "varchar",
 },
 {
 name: "stageId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "locationDescription",
 type: "text",
 isNullable: true,
 },
 {
 name: "resolutionDetails",
 type: "text",
 isNullable: true,
 },
 {
 name: "targetResolutionDate",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "resolvedByUserId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "resolvedAt",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "relatedChecklistItemId",
 type: "uuid",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["reportedByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["assignedToUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["stageId"],
 referencedColumnNames: ["id"],
 referencedTableName: "stage",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["resolvedByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["relatedChecklistItemId"],
 referencedColumnNames: ["id"],
 referencedTableName: "compliance_checklist_item", // Note: Assumes compliance_checklist_item is created before issue
 onDelete: "SET NULL",
 isNullable: true,
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "calendar_event",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "title",
 type: "varchar",
 },
 {
 name: "description",
 type: "text",
 isNullable: true,
 },
 {
 name: "startTime",
 type: "timestamp",
 },
 {
 name: "endTime",
 type: "timestamp",
 },
 {
 name: "location",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "eventType",
 type: "varchar",
 },
 {
 name: "createdByUserId",
 type: "uuid",
 },
 {
 name: "isAllDay",
 type: "boolean",
 default: false,
 },
 {
 name: "externalId",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "source",
 type: "varchar",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 // Ensure referencedTableName is correct if using a different name for Project entity table
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["createdByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "delivery_request",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "projectId",
 type: "uuid",
 },
 {
 name: "materialName",
 type: "varchar",
 },
 {
 name: "quantity",
 type: "decimal",
 },
 {
 name: "unit",
 type: "varchar",
 },
 {
 name: "supplierNameOrId",
 type: "varchar", // or uuid if referencing a user/supplier table
 },
 {
 name: "requestedDeliveryDate",
 type: "date",
 },
 {
 name: "confirmedDeliveryDate",
 type: "date",
 isNullable: true,
 },
 {
 name: "actualDeliveryDate",
 type: "date",
 isNullable: true,
 },
 {
 name: "status",
 type: "varchar",
 },
 {
 name: "notes",
 type: "text",
 isNullable: true,
 },
 {
 name: "createdByUseriD",
 type: "uuid",
 },
 {
 name: "invoiceNumber",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "attachedDocumentId",
 type: "uuid",
 isNullable: true,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["projectId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["createdByUseriD"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 }),
 new TableForeignKey({
 columnNames: ["attachedDocumentId"],
 referencedColumnNames: ["id"],
 referencedTableName: "project_document",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 ],
 }), true);

 await queryRunner.createTable(new Table({
            name: "notification",
            columns: [
                {
                    name: "id",
                    type: "uuid",
                    isPrimary: true,
                    isGenerated: true,
                    generator: "uuid",
                },
                {
                    name: "userId",
                    type: "uuid",
                },
                {
                    name: "projectId",
                    type: "uuid",
                },
                {
                    name: "type",
                    type: "varchar",
                },
                {
                    name: "message",
                    type: "text",
                },
                {
                    name: "relatedItemId",
                    type: "uuid", // Assuming UUID for related items
                    isNullable: true,
                },
                {
                    name: "relatedItemType",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "timestamp",
                    type: "timestamp",
                    default: "NOW()",
                },
                {
                    name: "isRead",
                    type: "boolean",
                    default: false,
                },
            ],
            foreignKeys: [
                new TableForeignKey({
                    columnNames: ["userId"],
                    referencedColumnNames: ["id"],
                    referencedTableName: "user",
                    onDelete: "CASCADE",
                }),
                new TableForeignKey({
                    columnNames: ["projectId"],
                    referencedColumnNames: ["id"],
                    referencedTableName: "project",
                    onDelete: "CASCADE",
                }),
            ],
        }), true);


        await queryRunner.createTable(new Table({
            name: "building_standard",
            columns: [
                {
                    name: "id",
                    type: "uuid",
                    isPrimary: true,
                    isGenerated: true,
                    generator: "uuid",
                },
                {
                    name: "name",
                    type: "varchar",
                },
                {
                    name: "category",
                    type: "varchar",
                },
                {
                    name: "reference",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "description",
                    type: "text",
                    isNullable: true,
                },
                {
                    name: "linkToSource",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "version",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "lastReviewed",
                    type: "date",
                    isNullable: true,
                },
            ],
        }), true);

 await queryRunner.createTable(new Table({
            name: "activity_log_entry",
            columns: [
                {
                    name: "id",
                    type: "uuid",
                    isPrimary: true,
                    isGenerated: true,
                    generator: "uuid",
                },
                {
                    name: "timestamp",
                    type: "timestamp",
 default: "NOW()",
                },
                {
                    name: "userId",
                    type: "uuid",
                },
                {
                    name: "userName",
                    type: "varchar",
                },
                {
                    name: "userRole",
                    type: "varchar",
                },
                {
                    name: "actionType",
                    type: "varchar",
                },
                {
                    name: "description",
                    type: "text",
                },
                {
                    name: "relatedItemId",
                    type: "uuid", // Assuming UUID for related items
                    isNullable: true,
                },
                {
                    name: "relatedItemType",
                    type: "varchar",
                    isNullable: true,
                },
                {
                    name: "projectId",
                    type: "uuid",
                },
            ],
            foreignKeys: [
                new TableForeignKey({
                    columnNames: ["userId"],
                    referencedColumnNames: ["id"],
                    referencedTableName: "user",
                    onDelete: "CASCADE",
                }),
                new TableForeignKey({
                    columnNames: ["projectId"],
                    referencedColumnNames: ["id"],
                    referencedTableName: "project",
                    onDelete: "CASCADE",
                }),
            ],
 }), true);

 await queryRunner.createTable(new Table({
 name: "compliance_checklist_item",
 columns: [
 {
 name: "id",
 type: "uuid",
 isPrimary: true,
 isGenerated: true,
 generator: "uuid",
 },
 {
 name: "standardId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "customStandardName",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "stageId",
 type: "uuid",
 },
 {
 name: "category",
 type: "varchar",
 },
 {
 name: "title",
 type: "varchar",
 },
 {
 name: "description",
 type: "text",
 isNullable: true,
 },
 {
 name: "status",
 type: "varchar",
 },
 {
 name: "severity",
 type: "varchar",
 isNullable: true,
 },
 {
 name: "notes",
 type: "text",
 isNullable: true,
 },
 {
 name: "evidencePhotoUrls",
 type: "jsonb",
 isNullable: true,
 },
 {
 name: "photoCaptions",
 type: "jsonb",
 isNullable: true,
 },
 {
 name: "checkedByUserId",
 type: "uuid",
 isNullable: true,
 },
 {
 name: "checkedAt",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "correctiveActionPlan",
 type: "text",
 isNullable: true,
 },
 {
 name: "resolvedAt",
 type: "timestamp",
 isNullable: true,
 },
 {
 name: "order",
 type: "integer",
 isNullable: true,
 },
 {
 name: "isMandatoryForCompletion",
 type: "boolean",
 default: false,
 },
 ],
 foreignKeys: [
 new TableForeignKey({
 columnNames: ["standardId"],
 referencedColumnNames: ["id"],
 referencedTableName: "building_standard",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 new TableForeignKey({
 columnNames: ["stageId"],
 referencedColumnNames: ["id"],
 referencedTableName: "stage",
 onDelete: "CASCADE",
 }),
 new TableForeignKey({
 columnNames: ["checkedByUserId"],
 referencedColumnNames: ["id"],
 referencedTableName: "user",
 onDelete: "SET NULL",
 isNullable: true,
 }),
 ],
 }), true);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("activity_log_entry"); // Drop activity_log_entry before tables it references (user, project)
        await queryRunner.dropTable("project_report"); // Drop project_report before tables it references (project, user, stage)
        await queryRunner.dropTable("project_document");
        await queryRunner.dropTable("attendance_record");
        await queryRunner.dropTable("stage");
        await queryRunner.dropTable("chat_message"); // Drop chat_message before chat_thread
        await queryRunner.dropTable("expense");
 await queryRunner.dropTable("issue"); // Drop issue before tables it references (project, user, stage, compliance_checklist_item)
        await queryRunner.dropTable("chat_thread");
        await queryRunner.dropTable("project");
 await queryRunner.dropTable("site_media"); // Drop site_media before tables it references (task, issue, compliance_checklist_item)
 await queryRunner.dropTable("calendar_event"); // Drop calendar_event before tables it references (project, user)
 await queryRunner.dropTable("budget_item");
 await queryRunner.dropTable("task");
 await queryRunner.dropTable("delivery_request"); // Drop before tables it references (project, user, project_document)
        await queryRunner.dropTable("notification"); // Drop notification before tables it references (user, project)
        await queryRunner.dropTable("user");
        await queryRunner.dropTable("building_standard");
 await queryRunner.dropTable("compliance_checklist_item");
    }
}