# Muối Deutsch Center - Backend Development Rules

## 🎯 Project Context
- **Project Name**: Muối Deutsch Center - Course Management System
- **Framework**: NestJS 10+
- **Database**: PostgreSQL with Prisma ORM
- **Language**: TypeScript (strict mode)
- **API Style**: RESTful with OpenAPI/Swagger documentation

## 📋 Code Standards

### TypeScript Configuration
- **Strict mode**: Always enabled
- **No implicit any**: Required
- **Null checks**: Strict null checks enabled
- **Decorators**: Experimental decorators enabled for NestJS

### Naming Conventions
- **Files**: kebab-case (e.g., `course.service.ts`, `create-course.dto.ts`)
- **Classes**: PascalCase (e.g., `CourseService`, `CreateCourseDto`)
- **Interfaces**: PascalCase with `I` prefix for pure interfaces (e.g., `IRepository`)
- **Methods/Functions**: camelCase (e.g., `findAllCourses`, `createCourse`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_STUDENTS`, `DEFAULT_PAGE_SIZE`)
- **Enums**: PascalCase for enum name, UPPER_CASE for values

### File Structure Pattern
```
src/
├── modules/
│   └── [module-name]/
│       ├── dto/
│       │   ├── create-[entity].dto.ts
│       │   ├── update-[entity].dto.ts
│       │   ├── query-[entity].dto.ts
│       │   └── [entity]-response.dto.ts
│       ├── entities/
│       │   └── [entity].entity.ts
│       ├── [module-name].controller.ts
│       ├── [module-name].service.ts
│       ├── [module-name].module.ts
│       └── [module-name].service.spec.ts
```

## 🏗️ Architecture Patterns

### DTOs (Data Transfer Objects)
- **Create DTO**: All required fields with validation decorators
- **Update DTO**: Extends `PartialType(CreateDto)` making all fields optional
- **Query DTO**: Pagination, filtering, sorting parameters
- **Response DTO**: Mirror Prisma models with `@ApiProperty` decorators

### Validation Rules
- Use `class-validator` decorators on all DTOs
- Always include Swagger `@ApiProperty` or `@ApiPropertyOptional`
- Validation examples:
  ```typescript
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  @ApiProperty({ example: 'Sample Title', minLength: 5, maxLength: 200 })
  title: string;
  ```

### Service Layer Patterns
- **Single Responsibility**: One service per entity/domain
- **Dependency Injection**: Use constructor injection
- **Error Handling**: Throw `HttpException` with appropriate status codes
- **Transaction Support**: Use Prisma transactions for multi-step operations
- **Return Types**: Always return DTOs, never raw Prisma models

### Controller Patterns
- **Route Decorators**: Use `@Get()`, `@Post()`, `@Put()`, `@Patch()`, `@Delete()`
- **HTTP Status**: Explicit `@HttpCode()` when not default
- **Swagger**: Document with `@ApiOperation()`, `@ApiResponse()`
- **Validation**: Use `@Body()`, `@Query()`, `@Param()` with DTOs

## 🗄️ Database Patterns

### Prisma Schema Rules
- **Naming**: Use singular for model names (e.g., `Course`, not `Courses`)
- **IDs**: Always use UUID with `@default(uuid())`
- **Timestamps**: Include `createdAt` and `updatedAt`
- **Soft Delete**: Add `deletedAt DateTime?` for soft deletes
- **Indexes**: Add `@@index` for frequently queried fields
- **Relations**: Define both sides of relationships

### Migration Strategy
- **Development**: Use `prisma migrate dev`
- **Production**: Use `prisma migrate deploy`
- **Naming**: Descriptive migration names (e.g., `add_course_level_index`)

## 📝 Documentation Standards

### Swagger/OpenAPI
- Every endpoint must have `@ApiOperation()` with summary and description
- Define `@ApiResponse()` for all possible HTTP status codes
- Use `@ApiProperty()` on all DTO properties with examples
- Group endpoints with `@ApiTags()`

### Code Comments
- Add JSDoc comments for complex business logic
- Explain "why" not "what" in comments
- Document public APIs and interfaces

## 🧪 Testing Requirements

### Unit Tests
- Test file naming: `[name].service.spec.ts`
- Mock external dependencies
- Aim for 80%+ coverage on services
- Use Jest's `describe` and `it` blocks

### E2E Tests
- Test file naming: `[module].e2e-spec.ts`
- Test complete user flows
- Use test database (separate from dev/prod)

## 🔒 Security Best Practices

- **Validation**: Validate all input at controller level
- **SQL Injection**: Use Prisma's parameterized queries (automatic)
- **Environment Variables**: Never commit `.env` files
- **CORS**: Configure explicitly in `main.ts`
- **Rate Limiting**: Apply to public endpoints

## 🚀 Performance Guidelines

- **Database Queries**:
  - Use `select` to fetch only needed fields
  - Implement pagination for list endpoints
  - Use indexes for common query patterns
  - Batch operations when possible

- **Caching**: Consider Redis for frequently accessed data

## 📦 Module Structure Template

When creating a new module, follow this checklist:

1. ✅ Create DTOs (create, update, query, response)
2. ✅ Create Entity class
3. ✅ Create Service with CRUD operations
4. ✅ Create Controller with REST endpoints
5. ✅ Create Module file with imports
6. ✅ Add Swagger documentation
7. ✅ Write unit tests for service
8. ✅ Write E2E tests for endpoints
9. ✅ Update Prisma schema if needed
10. ✅ Run migrations

## 🎨 Example Patterns

### Service Method Template
```typescript
async findAll(query: QueryDto): Promise<PaginatedResponseDto> {
  const { page = 1, limit = 10, ...filters } = query;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    this.prisma.model.findMany({
      where: filters,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    this.prisma.model.count({ where: filters }),
  ]);

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
```

### Controller Endpoint Template
```typescript
@Get()
@ApiOperation({ summary: 'Get all items' })
@ApiResponse({ status: 200, type: PaginatedResponseDto })
async findAll(@Query() query: QueryDto) {
  return this.service.findAll(query);
}
```

## 🔄 Development Workflow

1. **Branch**: Create feature branch from `develop`
2. **Code**: Implement feature following patterns above
3. **Test**: Write and run tests
4. **Lint**: Run `npm run lint`
5. **Format**: Run `npm run format`
6. **Commit**: Use conventional commits (feat, fix, docs, etc.)
7. **PR**: Create pull request with description

## 📚 Required Dependencies

### Core
- `@nestjs/common`, `@nestjs/core`
- `@prisma/client`
- `class-validator`, `class-transformer`
- `@nestjs/swagger`

### Dev
- `prisma`
- `@nestjs/testing`
- `jest`, `supertest`
- `@types/*` packages

---

**Last Updated**: January 2026  
**Version**: 1.0  
**Maintained By**: Muối Deutsch Development Team
