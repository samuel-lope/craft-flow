import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedGraph, NodeType } from "../types";

export const generateGraphFromPrompt = async (prompt: string): Promise<GeneratedGraph | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const systemInstruction = `
      You are an expert in visual programming graph generation for a geometric design tool.
      Your task is to convert a user's natural language description into a node graph structure (nodes and edges).

      Available Node Types:
      1. '${NodeType.SLIDER}': Outputs a number. Data needs { label: string, value: number, min: number, max: number }.
      2. '${NodeType.COLOR}': Outputs a hex color string. Data needs { label: string, value: string }.
      3. '${NodeType.SHAPE_CIRCLE}': Input handles: x, y, radius, fill, stroke.
      4. '${NodeType.SHAPE_RECT}': Input handles: x, y, width, height, fill, stroke.
      5. '${NodeType.SHAPE_TRIANGLE}': Input handles: x, y, size, fill, stroke.

      The output area is roughly 800x600. Center is 400,300.
      Create a logical layout where input nodes (sliders, colors) are on the left, and shape nodes are on the right.
      Connect them logically based on the user request.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nodes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING },
                  position: {
                    type: Type.OBJECT,
                    properties: {
                      x: { type: Type.NUMBER },
                      y: { type: Type.NUMBER },
                    },
                  },
                  data: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      value: { type: Type.STRING }, // Send as string, parse later if number
                      min: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                    },
                  },
                },
                required: ["id", "type", "position", "data"],
              },
            },
            edges: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  source: { type: Type.STRING },
                  target: { type: Type.STRING },
                  sourceHandle: { type: Type.STRING },
                  targetHandle: { type: Type.STRING },
                },
                required: ["id", "source", "target", "targetHandle"],
              },
            },
          },
        },
      },
    });

    const text = response.text;
    if (!text) return null;
    
    const parsed = JSON.parse(text);
    
    // Post-processing to fix types since Schema forces specific types
    parsed.nodes = parsed.nodes.map((n: any) => {
      if (n.type === NodeType.SLIDER) {
        n.data.value = Number(n.data.value) || 0;
      }
      return n;
    });

    return parsed as GeneratedGraph;

  } catch (error) {
    console.error("Error generating graph:", error);
    return null;
  }
};