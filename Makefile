BACKEND_IMAGE      ?= no-ethical-billionaire-backend
FRONTEND_IMAGE     ?= no-ethical-billionaire-frontend
BACKEND_CONTAINER  ?= neb-backend
FRONTEND_CONTAINER ?= neb-frontend
BACKEND_PORT       ?= 8000
FRONTEND_PORT      ?= 8080
DOCKER_RUN_FLAGS   ?=

# --- Docker builds ---

.PHONY: build
build: build-backend build-frontend

.PHONY: build-backend
build-backend:
	docker build -f devops/backend/Dockerfile -t $(BACKEND_IMAGE) .

.PHONY: build-frontend
build-frontend:
	docker build -f devops/frontend/Dockerfile -t $(FRONTEND_IMAGE) .

# --- Docker runs ---

.PHONY: run-backend-docker
run-backend-docker: build-backend
	@docker rm -f $(BACKEND_CONTAINER) >/dev/null 2>&1 || true
	docker run $(DOCKER_RUN_FLAGS) --rm --name $(BACKEND_CONTAINER) -p $(BACKEND_PORT):8000 $(BACKEND_IMAGE)

.PHONY: run-frontend-docker
run-frontend-docker: build-frontend
	@docker rm -f $(FRONTEND_CONTAINER) >/dev/null 2>&1 || true
	docker run $(DOCKER_RUN_FLAGS) --rm --name $(FRONTEND_CONTAINER) -p $(FRONTEND_PORT):80 $(FRONTEND_IMAGE)

.PHONY: run-docker
run-docker: DOCKER_RUN_FLAGS := -d
run-docker: run-backend-docker run-frontend-docker
	@echo "Backend:  http://localhost:$(BACKEND_PORT)"
	@echo "Frontend: http://localhost:$(FRONTEND_PORT)"
	@trap 'docker rm -f $(BACKEND_CONTAINER) $(FRONTEND_CONTAINER) >/dev/null 2>&1 || true' INT TERM EXIT; \
	docker logs -f $(BACKEND_CONTAINER) & \
	docker logs -f $(FRONTEND_CONTAINER) & \
	wait

.PHONY: stop-docker
stop-docker:
	@docker rm -f $(BACKEND_CONTAINER) $(FRONTEND_CONTAINER) >/dev/null 2>&1 || true

# --- Local runs (no Docker) ---

.PHONY: run-backend-local
run-backend-local:
	cd backend && uv run uvicorn app.main:app --reload --host 127.0.0.1 --port $(BACKEND_PORT)

.PHONY: run-frontend-local
run-frontend-local:
	cd frontend && { [ -d node_modules ] || npm ci; } && npm run dev -- --host 127.0.0.1 --port $(FRONTEND_PORT) --strictPort

.PHONY: run-local
run-local:
	@trap 'kill $$backend_pid $$frontend_pid 2>/dev/null || true' INT TERM EXIT; \
	$(MAKE) --no-print-directory run-backend-local & backend_pid=$$!; \
	$(MAKE) --no-print-directory run-frontend-local & frontend_pid=$$!; \
	wait
