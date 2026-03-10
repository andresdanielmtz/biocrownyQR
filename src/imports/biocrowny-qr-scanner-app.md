Design a mobile application UI for a React Native app for a Mexican company called Biocrowny. The app will be used internally by company employees to scan and register QR codes printed on company tickets.

Context

Biocrowny employees receive physical tickets containing QR codes. The purpose of the app is to scan these QR codes and register them in the system for tracking and operational purposes.

The application will be used frequently throughout the day by employees in operational environments.

Target Users

The main users are company employees working in environments such as logistics, warehouse operations, and field work.

Many users may have low technological literacy, meaning they may not be familiar with complex mobile interfaces. The design must therefore prioritize clarity, simplicity, and accessibility.

Accessibility Requirements

The interface must be extremely easy to understand and operate, even for users with technological illiteracy.

Prioritize:

Very large buttons

Minimal text

Clear icons

Step-by-step actions

Strong visual feedback

High contrast colors

Clear success/error states

Use visual cues and icons whenever possible instead of relying only on text.

Interactions should require the minimum number of steps possible.

Design Style

Use the Biocrowny company color palette:

Light Blue (primary dominant color)

White

Black

The design should feel:

Clean

Professional

Modern

Minimalistic

Highly readable

The light blue color should be the dominant brand color throughout the interface.

Screens to Generate

Create a full mobile UI flow including:

1. Login Screen

Company logo

Employee ID or email field

Password field

Large login button

2. Home Dashboard

Welcome message

Large button to start scanning QR codes

Optional simple stats:

QRs scanned today

Successful registrations

3. QR Scanner Screen

Camera interface

Large QR detection frame

Clear instruction: “Scan the QR code on the ticket”

Flash toggle

4. Scan Result Screen

Display scanned QR information

Status indicator (Success / Already Registered / Error)

Large buttons: Confirm / Scan Again

5. Scan History Screen

Simple list of scanned QRs

Timestamp

Status indicator

UX Principles

The app should prioritize:

Speed

Clarity

Low cognitive load

Error prevention

Clear system feedback

Every important action should have visual confirmation (such as color change, icons, or animations).

Components

Generate reusable UI components including:

Primary buttons

Status badges

Card components

List items

Modal alerts

Navigation elements

Components should be designed with Auto Layout so they can scale easily.

Layout

Design for mobile devices (iPhone and Android standard screen sizes) and ensure the UI follows React Native mobile design patterns.

The final result should feel like a simple, efficient internal tool optimized for daily operational use.