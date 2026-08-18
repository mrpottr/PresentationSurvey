import os
import random
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# Try to import seaborn for prettier styling, fallback to clean matplotlib if not available
try:
    import seaborn as sns
    sns.set_theme(style="whitegrid")
    HAS_SEABORN = True
except ImportError:
    HAS_SEABORN = False

# Ensure output folders exist
os.makedirs("results/charts", exist_ok=True)

print("Defining survey configuration...")

# 1. Survey configurations (Q1 - Q12)
questions_config = {
    "q1": {
        "text": "What is your age? *",
        "type": "single",
        "options": ["Under 18", "18-24", "25-34", "35-54", "55-65"],
        "weights": [0.08, 0.45, 0.32, 0.12, 0.03]
    },
    "q2": {
        "text": "Which category best describes your current role? *",
        "type": "single",
        "options": [
            "Middle School Student",
            "High School Student",
            "University/College Student",
            "Working Professional (Business or Corporate)",
            "Educator"
        ],
        "weights": [0.05, 0.15, 0.45, 0.25, 0.10]
    },
    "q3": {
        "text": "How often do you have to speak or present in front of a live audience? *",
        "type": "single",
        "options": [
            "Rarely (1-2 times a year)",
            "Occasionally (Every few months)",
            "Frequently (Monthly)",
            "Very Frequently (Weekly)",
            "Daily"
        ],
        "weights": [0.30, 0.40, 0.18, 0.09, 0.03]
    },
    "q4": {
        "text": "When speaking in front of a group, which of these vocal habits do you struggle with the MOST? *",
        "type": "multi",
        "options": [
            "Using filler words repeatedly (\"um,\" \"uh,\" \"like,\" \"you know\")",
            "Speaking too fast",
            "Speaking too slowly",
            "Speaking in a monotone voice (lacking energy or emotion)",
            "Nervousness",
            "Poor pronunciation",
            "Forgetting content",
            "Speaking too quietly/ people have trouble hearing me",
            "Mumbling or stumbling over my words"
        ],
        "probs": [0.75, 0.60, 0.15, 0.30, 0.80, 0.20, 0.40, 0.25, 0.35]
    },
    "q5": {
        "text": "Which body language issues do you experience? *",
        "type": "multi",
        "options": [
            "Poor eye contact",
            "Crossing arms",
            "Hands shaking / sweaty hands",
            "Standing too still",
            "Too much movement",
            "Poor posture",
            "Facial expressions",
            "Looking at slides too much"
        ],
        "probs": [0.55, 0.35, 0.45, 0.30, 0.25, 0.35, 0.20, 0.65]
    },
    "q6": {
        "text": "When speaking, how heavily do you rely on written notes or scripts? *",
        "type": "multi",
        "options": [
            "I read almost word-for-word from a script or my slides.",
            "I glance at detailed notes frequently to make sure I don't miss anything.",
            "I only use brief bullet points to jog my memory.",
            "I speak entirely from memory with no notes.",
            "Other"
        ],
        "probs": [0.25, 0.45, 0.40, 0.15, 0.08]
    },
    "q7": {
        "text": "Which part of presentations is most difficult? *",
        "type": "multi",
        "options": [
            "Starting presentation",
            "Explaining concepts",
            "Answering questions",
            "Ending presentation",
            "Managing nervousness"
        ],
        "probs": [0.45, 0.30, 0.50, 0.20, 0.75]
    },
    "q8": {
        "text": "What do you naturally tend to do with your hands and body while speaking? (Select all that apply) *",
        "type": "multi",
        "options": [
            "Fidgeting (playing with a pen, clothes, hair, or a ring)",
            "Keeping my hands stuffed in my pockets or crossed over my chest",
            "Standing completely stiff like a statue",
            "Pacing back and forth nervously",
            "Using awkward or repetitive hand gestures"
        ],
        "probs": [0.55, 0.40, 0.30, 0.35, 0.45]
    },
    "q9": {
        "text": "What is your biggest struggle regarding eye contact while speaking? *",
        "type": "multi",
        "options": [
            "I stare at my notes/screen and rarely look up.",
            "I look at the floor or the back wall to avoid looking at faces.",
            "I only make eye contact with one person (like the teacher or boss).",
            "I scan the room too quickly without actually connecting with anyone.",
            "I don't struggle with eye contact."
        ],
        "probs": [0.40, 0.35, 0.30, 0.45, 0.15]
    },
    "q10": {
        "text": "How do you physically feel in the 5 minutes right before you have to start speaking? *",
        "type": "single",
        "options": [
            "Intense panic (heart racing, sweating, nausea)",
            "Very nervous (butterflies in stomach, shaky hands)",
            "Slightly anxious, but manageable"
        ],
        "weights": [0.22, 0.53, 0.25]
    },
    "q11": {
        "text": "How do you currently prepare? *",
        "type": "single",
        "options": [
            "Practice alone",
            "Practice in front of mirror",
            "Practice with friends",
            "Record myself",
            "Practice with lecturer",
            "Don't practice"
        ],
        "weights": [0.55, 0.20, 0.12, 0.08, 0.02, 0.03]
    },
    "q12": {
        "text": "Have you ever received feedback about your presentation? *",
        "type": "single",
        "options": ["Yes", "No"],
        "weights": [0.72, 0.28]
    }
}

first_names = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen"]
last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"]

def generate_mock_email(role):
    f_name = random.choice(first_names).lower()
    l_name = random.choice(last_names).lower()
    rand_num = random.randint(100, 999)
    if role == "University/College Student":
        return f"{f_name}.{l_name}{rand_num}@university.edu"
    elif role == "Educator":
        return f"{f_name}.{l_name}@faculty.edu"
    elif role == "Working Professional (Business or Corporate)":
        domains = ["corporate.com", "enterprise.org", "techcorp.io", "financehub.net"]
        return f"{f_name}.{l_name}@{random.choice(domains)}"
    else:
        return f"{f_name}{l_name}{rand_num}@gmail.com"

num_responses = 100000
print(f"Generating {num_responses} synthetic survey responses with email verification...")

data = []

for i in range(num_responses):
    row = {}
    
    # Q1: Age
    age = np.random.choice(questions_config["q1"]["options"], p=questions_config["q1"]["weights"])
    
    # Q2: Role (Correlated with Age)
    if age == "Under 18":
        role_opts = ["Middle School Student", "High School Student", "University/College Student"]
        role_w = [0.4, 0.55, 0.05]
    elif age == "18-24":
        role_opts = ["High School Student", "University/College Student", "Working Professional (Business or Corporate)", "Educator"]
        role_w = [0.05, 0.80, 0.13, 0.02]
    else:
        role_opts = ["University/College Student", "Working Professional (Business or Corporate)", "Educator"]
        role_w = [0.05, 0.75, 0.20]
    
    role = np.random.choice(role_opts, p=role_w)
    
    # Generate Email first to place it as the first column in dict
    email = generate_mock_email(role)
    row["Email Address"] = email
    
    # Add other fields in order
    row[questions_config["q1"]["text"]] = age
    row[questions_config["q2"]["text"]] = role
    
    # Q3: Frequency
    freq = np.random.choice(questions_config["q3"]["options"], p=questions_config["q3"]["weights"])
    row[questions_config["q3"]["text"]] = freq
    
    # Q10: Physical Feeling (Highly correlates with presentation frequency)
    if freq in ["Very Frequently (Weekly)", "Daily"]:
        q10_w = [0.08, 0.32, 0.60]  # Less anxiety
    elif freq == "Rarely (1-2 times a year)":
        q10_w = [0.35, 0.50, 0.15]  # High anxiety
    else:
        q10_w = questions_config["q10"]["weights"]
    
    q10_val = np.random.choice(questions_config["q10"]["options"], p=q10_w)
    
    # Helper scale for anxiety influence on struggles
    anxiety_score = 1.3 if q10_val.startswith("Intense") else (1.0 if q10_val.startswith("Very") else 0.7)
    
    # Q4: Vocal Habits
    q4_selected = []
    for opt, prob in zip(questions_config["q4"]["options"], questions_config["q4"]["probs"]):
        adjusted_prob = min(0.95, prob * anxiety_score)
        if random.random() < adjusted_prob:
            q4_selected.append(opt)
    if not q4_selected:
        q4_selected.append(random.choice(questions_config["q4"]["options"]))
    row[questions_config["q4"]["text"]] = ";".join(q4_selected)
    
    # Q5: Body Language Issues
    q5_selected = []
    for opt, prob in zip(questions_config["q5"]["options"], questions_config["q5"]["probs"]):
        adjusted_prob = min(0.95, prob * anxiety_score)
        if random.random() < adjusted_prob:
            q5_selected.append(opt)
    if not q5_selected:
        q5_selected.append(random.choice(questions_config["q5"]["options"]))
    row[questions_config["q5"]["text"]] = ";".join(q5_selected)
    
    # Q6: Rely on written notes
    q6_selected = []
    for opt, prob in zip(questions_config["q6"]["options"], questions_config["q6"]["probs"]):
        if random.random() < prob:
            q6_selected.append(opt)
    if not q6_selected:
        q6_selected.append("I only use brief bullet points to jog my memory.")
    row[questions_config["q6"]["text"]] = ";".join(q6_selected)
    
    # Q7: Presentation difficult parts
    q7_selected = []
    for opt, prob in zip(questions_config["q7"]["options"], questions_config["q7"]["probs"]):
        adjusted_prob = min(0.95, prob * anxiety_score)
        if random.random() < adjusted_prob:
            q7_selected.append(opt)
    if not q7_selected:
        q7_selected.append(random.choice(questions_config["q7"]["options"]))
    row[questions_config["q7"]["text"]] = ";".join(q7_selected)
    
    # Q8: Natural tend to do with hands
    q8_selected = []
    for opt, prob in zip(questions_config["q8"]["options"], questions_config["q8"]["probs"]):
        adjusted_prob = min(0.95, prob * anxiety_score)
        if random.random() < adjusted_prob:
            q8_selected.append(opt)
    if not q8_selected:
        q8_selected.append(random.choice(questions_config["q8"]["options"]))
    row[questions_config["q8"]["text"]] = ";".join(q8_selected)
    
    # Q9: Eye contact struggles
    q9_selected = []
    for opt, prob in zip(questions_config["q9"]["options"], questions_config["q9"]["probs"]):
        adjusted_prob = min(0.95, prob * anxiety_score)
        if random.random() < adjusted_prob:
            q9_selected.append(opt)
    if not q9_selected:
        q9_selected.append("I don't struggle with eye contact.")
    row[questions_config["q9"]["text"]] = ";".join(q9_selected)
    
    row[questions_config["q10"]["text"]] = q10_val
    
    # Q11: How do you prepare
    q11_val = np.random.choice(questions_config["q11"]["options"], p=questions_config["q11"]["weights"])
    row[questions_config["q11"]["text"]] = q11_val
    
    # Q12: Feedback
    q12_val = np.random.choice(questions_config["q12"]["options"], p=questions_config["q12"]["weights"])
    row[questions_config["q12"]["text"]] = q12_val
    
    data.append(row)
    if (i + 1) % 25000 == 0:
        print(f"Generated {i + 1} responses...")

df = pd.DataFrame(data)

# Save to Excel
excel_path = "results/responses.xlsx"
print(f"Saving to Excel file at '{excel_path}' (this might take a few moments)...")
df.to_excel(excel_path, index=True, index_label="ID")
print("Excel file saved successfully!")

# Define color schemes for graphs
primary_color = "#6366f1"
colors_pie = ["#6366f1", "#ec4899", "#0ea5e9", "#10b981", "#f59e0b", "#8b5cf6"]

print("Analyzing data and generating charts...")

# Generate graphs for each question
for q_key, q_val in questions_config.items():
    q_text = q_val["text"]
    q_type = q_val["type"]
    options = q_val["options"]
    
    plt.figure(figsize=(10, 6))
    
    # Set dark-themed styling for plots to match the new web aesthetics!
    plt.gcf().patch.set_facecolor('#0b0f19')
    plt.gca().set_facecolor('#0b0f19')
    plt.gca().tick_params(colors='#94a3b8')
    plt.gca().xaxis.label.set_color('#94a3b8')
    plt.gca().yaxis.label.set_color('#94a3b8')
    
    if q_type == "single":
        counts = df[q_text].value_counts().reindex(options).fillna(0)
        
        if len(options) <= 3:
            wedges, texts, autotexts = plt.pie(counts, labels=counts.index, autopct='%1.1f%%', colors=colors_pie[:len(options)], 
                    startangle=140, textprops={'fontsize': 11, 'color': '#f8fafc', 'weight': 'bold'})
            # Make sure pie label text stands out
            for t in texts:
                t.set_color('#f8fafc')
            plt.title(f"Analysis: {q_text}", fontsize=13, weight='bold', pad=20, color='#ffffff')
        else:
            # Bar Chart
            bars = plt.bar(counts.index, counts.values, color=primary_color, edgecolor='none', width=0.6)
            plt.title(f"Analysis: {q_text}", fontsize=13, weight='bold', pad=20, color='#ffffff')
            plt.ylabel("Number of Responses", fontsize=11, color='#94a3b8')
            plt.xticks(rotation=15, ha='right', fontsize=9, color='#94a3b8')
            for bar in bars:
                height = bar.get_height()
                plt.text(bar.get_x() + bar.get_width()/2.0, height + 500, f'{int(height):,}', 
                         ha='center', va='bottom', fontsize=8, weight='bold', color='#f8fafc')
                
    elif q_type == "multi":
        all_selections = []
        for cell in df[q_text].dropna():
            all_selections.extend(cell.split(";"))
        
        series_selections = pd.Series(all_selections)
        counts = series_selections.value_counts().reindex(options).fillna(0)
        
        y_pos = np.arange(len(counts))
        bars = plt.barh(y_pos, counts.values, color=primary_color, edgecolor='none', height=0.6)
        
        plt.yticks(y_pos, counts.index, fontsize=9, color='#94a3b8')
        plt.gca().invert_yaxis()
        plt.xlabel("Number of Responses", fontsize=11, color='#94a3b8')
        plt.title(f"Analysis: {q_text}", fontsize=13, weight='bold', pad=20, color='#ffffff')
        
        for bar in bars:
            width = bar.get_width()
            plt.text(width + 500, bar.get_y() + bar.get_height()/2.0, f'{int(width):,}', 
                     ha='left', va='center', fontsize=8, weight='bold', color='#f8fafc')
            
    # Clean up chart borders
    for spine in plt.gca().spines.values():
        spine.set_visible(False)
    plt.gca().spines['bottom'].set_visible(True) if q_type == "single" and len(options) > 3 else None
    plt.gca().spines['left'].set_visible(True) if q_type == "multi" else None
    plt.gca().spines['bottom'].set_color('#1e293b')
    plt.gca().spines['left'].set_color('#1e293b')
    
    plt.tight_layout()
    chart_filename = f"results/charts/{q_key}_analysis.png"
    plt.savefig(chart_filename, dpi=150, facecolor='#0b0f19')
    plt.close()
    print(f"Generated chart: {chart_filename}")

print("\nAll 12 analysis graphs and the Excel responses file have been successfully created inside the 'results/' folder!")
