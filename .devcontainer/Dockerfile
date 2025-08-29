FROM mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm

# Switch to node user first
USER node

# Install uv as node user
RUN curl -LsSf https://astral.sh/uv/install.sh | sh

# Add uv to PATH
ENV PATH="/home/node/.local/bin:$PATH"

# Create virtual environment and install SuperClaude
RUN /home/node/.local/bin/uv venv /home/node/.venv && \
    /home/node/.local/bin/uv pip install --python /home/node/.venv/bin/python SuperClaude

# Add venv to PATH
ENV PATH="/home/node/.venv/bin:$PATH"

# Run SuperClaude install (allow failure)
RUN python -m SuperClaude install || true