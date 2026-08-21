# Warhammer Unit Finder

This project is a simple web application for searching Warhammer units by using unit abbreviations.

## System Diagram

```mermaid
flowchart TD

    A[User / Web Browser]

    B[Frontend Container<br/>Nginx]

    C[Backend Container<br/>Node.js + Express]

    D[Warhammer Unit Data<br/>CL - Chaos Lord<br/>LG - Legionaries<br/>CR - Chaos Rhino]

    A -->|Open localhost:8080| B

    B -->|API Request| C

    C -->|Search Unit Data| D

    D -->|Return Model Data| C

    C -->|JSON Response| B

    B -->|Display Result| A
```