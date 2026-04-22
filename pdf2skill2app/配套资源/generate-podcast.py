#!/usr/bin/env python3
"""
Fish Audio TTS - 播客音频生成器
用法：
  1. 设置 API Key:  export FISH_API_KEY="你的key"
  2. 首次使用先创建声音模型:
     python3 generate-podcast.py --create-voice 你的语音样本.wav
  3. 生成播客音频:
     python3 generate-podcast.py --voice-id 你的声音ID 播客脚本.txt -o 输出.mp3
  4. 或者用零样本克隆（不保存模型，一次性使用）:
     python3 generate-podcast.py --ref-audio 你的语音样本.wav --ref-text "样本中说的话" 播客脚本.txt -o 输出.mp3
"""

import argparse
import os
import sys


def create_voice(api_key: str, audio_path: str, title: str = "01fish-鱼头"):
    """上传语音样本，创建可复用的声音模型"""
    from fish_audio_sdk import Session

    session = Session(api_key)

    with open(audio_path, "rb") as f:
        voice = session.voice.create(
            title=title,
            voices=[f.read()],
            description="01fish 鱼头的声音",
        )

    print(f"声音模型创建成功！")
    print(f"Voice ID: {voice.id}")
    print(f"标题: {voice.title}")
    print(f"\n下次生成音频时使用: --voice-id {voice.id}")
    return voice.id


def generate_tts(
    api_key: str,
    text: str,
    output_path: str,
    voice_id: str = None,
    ref_audio_path: str = None,
    ref_text: str = None,
):
    """生成 TTS 音频"""
    from fish_audio_sdk import Session, TTSRequest, ReferenceAudio

    session = Session(api_key)

    # 构建请求
    kwargs = {"text": text}

    if voice_id:
        kwargs["reference_id"] = voice_id
        print(f"使用已保存的声音模型: {voice_id}")
    elif ref_audio_path:
        with open(ref_audio_path, "rb") as f:
            ref = ReferenceAudio(
                audio=f.read(),
                text=ref_text or "",
            )
        kwargs["references"] = [ref]
        print(f"使用零样本声音克隆: {ref_audio_path}")
    else:
        print("错误: 必须提供 --voice-id 或 --ref-audio")
        sys.exit(1)

    print(f"文本长度: {len(text)} 字")
    print(f"正在生成音频...")

    # 分段处理长文本（Fish Audio 单次有长度限制）
    MAX_CHARS = 1000
    if len(text) > MAX_CHARS:
        paragraphs = text.split("\n\n")
        chunks = []
        current = ""
        for p in paragraphs:
            if len(current) + len(p) > MAX_CHARS and current:
                chunks.append(current.strip())
                current = p
            else:
                current += "\n\n" + p if current else p
        if current.strip():
            chunks.append(current.strip())

        print(f"文本较长，分为 {len(chunks)} 段生成...")

        all_audio = b""
        for i, chunk in enumerate(chunks):
            print(f"  生成第 {i+1}/{len(chunks)} 段 ({len(chunk)} 字)...")
            chunk_kwargs = {**kwargs, "text": chunk}
            request = TTSRequest(**chunk_kwargs)
            result = b""
            for chunk_data in session.tts(request):
                result += chunk_data
            all_audio += result

        with open(output_path, "wb") as f:
            f.write(all_audio)
    else:
        request = TTSRequest(**kwargs)
        result = b""
        for chunk in session.tts(request):
            result += chunk

        with open(output_path, "wb") as f:
            f.write(result)

    size_mb = os.path.getsize(output_path) / (1024 * 1024)
    print(f"\n音频已生成: {output_path} ({size_mb:.1f} MB)")


def main():
    parser = argparse.ArgumentParser(description="Fish Audio TTS 播客生成器")
    parser.add_argument("input", nargs="?", help="播客脚本文件路径 (.txt)")
    parser.add_argument("-o", "--output", default="podcast.mp3", help="输出音频路径")
    parser.add_argument("--voice-id", help="已创建的 Fish Audio 声音模型 ID")
    parser.add_argument("--ref-audio", help="参考音频文件（零样本克隆）")
    parser.add_argument("--ref-text", default="", help="参考音频中说的文字")
    parser.add_argument("--create-voice", metavar="AUDIO", help="创建声音模型（传入语音样本路径）")
    parser.add_argument("--voice-title", default="01fish-鱼头", help="声音模型名称")

    args = parser.parse_args()

    api_key = os.environ.get("FISH_API_KEY")
    if not api_key:
        print("错误: 请设置环境变量 FISH_API_KEY")
        print("  export FISH_API_KEY=\"你的Fish Audio API Key\"")
        print("  获取地址: https://fish.audio/ → 设置 → API Key")
        sys.exit(1)

    # 模式 1: 创建声音模型
    if args.create_voice:
        create_voice(api_key, args.create_voice, args.voice_title)
        return

    # 模式 2: 生成音频
    if not args.input:
        parser.print_help()
        sys.exit(1)

    with open(args.input, "r", encoding="utf-8") as f:
        text = f.read().strip()

    generate_tts(
        api_key=api_key,
        text=text,
        output_path=args.output,
        voice_id=args.voice_id,
        ref_audio_path=args.ref_audio,
        ref_text=args.ref_text,
    )


if __name__ == "__main__":
    main()
